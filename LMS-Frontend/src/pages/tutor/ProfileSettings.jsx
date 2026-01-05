import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../utils/api";

// -------- helper data for suggestions ----------
const INDIAN_LANGUAGES = [
  "ENG",
];

export default function TutorProfileSettings() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    nativeLanguage: "",
    bio: "",
    facebook: "",
    whatsapp: "",
  });

  const [selectedReminder, setSelectedReminder] = useState("15 before a lesson");
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [timeZone, setTimeZone] = useState("Asia/Kolkata");
  const [googleAccount, setGoogleAccount] = useState("");
  const accountRef = useRef(null);
  const [profileTab, setProfileTab] = useState("personal");
  const [resumeTab, setResumeTab] = useState("education");
  const [mode, setMode] = useState("profile");

  const [resumeEntries, setResumeEntries] = useState([]);
  const [alert, setAlert] = useState("");
  const [errors, setErrors] = useState({});
  const [autoFilling, setAutoFilling] = useState(false);

  useEffect(() => {
    const fetchTutorData = async () => {
      try {
        setLoading(true);
        const [profileRes, resumeRes] = await Promise.all([
          api.get("/tutor/profile"),
          api.get("/tutor/resume")
        ]);
        if (profileRes.data) setProfile(profileRes.data);
        if (resumeRes.data) setResumeEntries(resumeRes.data);
      } catch (err) {
        console.log("Using mock tutor profile data (backend unavailable)");
        setProfile({
          fullName: "Rahul Verma",
          email: "rahul@example.com",
          phone: "+91 9876543210",
          gender: "male",
          address: "123, Street Name, City, Country",
          nativeLanguage: "Hindi",
          bio: "Experienced Mathematics tutor with over 5 years of teaching experience.",
          facebook: "https://facebook.com/rahulverma",
          whatsapp: "9876543210",
        });
        setResumeEntries([
          {
            id: 1,
            degree: "B.Tech in Computer Science",
            institute: "IIT Delhi",
            city: "Delhi",
            country: "India",
            startDate: "2015",
            endDate: "2019",
            ongoing: false
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchTutorData();
  }, []);

  const validateProfile = () => {
    const newErrors = {};
    if (!profile.fullName?.trim()) newErrors.fullName = "Full Name is required";
    if (!profile.email?.trim()) newErrors.email = "Email is required";
    if (!profile.phone?.trim()) newErrors.phone = "Phone is required";
    if (!profile.address?.trim()) newErrors.address = "Address is required";
    if (!profile.nativeLanguage?.trim()) newErrors.nativeLanguage = "Native language is required";
    if (!profile.bio?.trim()) newErrors.bio = "Please write a brief introduction";
    if (!profile.gender) newErrors.gender = "Please select gender";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setAlert("Please fill all required fields.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return false;
    }
    return true;
  };

  const handleSaveProfile = async () => {
    if (!validateProfile()) return;
    try {
      await api.put("/tutor/profile", profile);
      setAlert("Profile updated successfully");
    } catch (err) {
      console.log("Profile save simulated (backend unavailable)");
      setAlert("Profile saved (Development Mode)");
    }
  };

  const handleSaveAccount = async (type) => {
    try {
      let data = {};
      if (type === "password") {
        if (!passwords.new || passwords.new !== passwords.confirm) {
          setAlert("Passwords must match and not be empty");
          return;
        }
        data = { password: passwords.new };
      } else if (type === "timezone") {
        data = { timeZone };
      } else if (type === "reminder") {
        data = { reminder: selectedReminder };
      }

      await api.put("/tutor/account-settings", data);
      setAlert(`${type.charAt(0).toUpperCase() + type.slice(1)} updated successfully`);
    } catch (err) {
      console.log(`${type.charAt(0).toUpperCase() + type.slice(1)} save simulated (backend unavailable)`);
      setAlert(`${type.charAt(0).toUpperCase() + type.slice(1)} saved (Development Mode)`);
    }
  };

  const handleSaveEducation = async (entry) => {
    try {
      const res = await api.post("/tutor/resume", entry);
      setResumeEntries([...resumeEntries, res.data]);
    } catch (err) {
      console.log("Education save simulated (backend unavailable)");
      const newEntry = { id: Date.now(), ...entry };
      setResumeEntries([...resumeEntries, newEntry]);
    }
    setMode("profile");
    setProfileTab("personal");
    setResumeTab("education");
  };

  const handleDeleteEducation = async (id) => {
    try {
      await api.delete(`/tutor/resume/${id}`);
      setResumeEntries(resumeEntries.filter((edu) => edu.id !== id));
    } catch (err) {
      console.log("Education deletion simulated (backend unavailable)");
      setResumeEntries(resumeEntries.filter((edu) => edu.id !== id));
    }
  };

  const handleTabClick = (id) => {
    setProfileTab(id);
    if (id === "account" && accountRef.current) {
      accountRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (id === "personal") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleAutoFill = async () => {
    try {
      setAutoFilling(true);
      setAlert("");
      const res = await api.get("/tutor/autofill-resume");
      if (res.data) {
        if (res.data.profile) setProfile(prev => ({ ...prev, ...res.data.profile }));
        if (res.data.education) setResumeEntries(res.data.education);
        setAlert("Profile auto-filled successfully!");
      }
    } catch (err) {
      console.log("Auto-fill simulated (backend unavailable)");
      setProfile(prev => ({
        ...prev,
        fullName: "Rahul Verma",
        bio: "Senior Mathematics Tutor with a focus on Calculus and Algebra. Passionate about simplifying complex concepts.",
        nativeLanguage: "Hindi",
        address: "Powai, Mumbai, Maharashtra",
      }));
      setResumeEntries([
        {
          id: Date.now(),
          degree: "M.Sc in Applied Mathematics",
          institute: "IIT Bombay",
          city: "Mumbai",
          country: "India",
          startDate: "2019",
          endDate: "2021",
          ongoing: false
        }
      ]);
      setAlert("Profile auto-filled (Mock Data)");
    } finally {
      setAutoFilling(false);
    }
  };

  useEffect(() => {
    if (!loading && !profile.fullName) {
      handleAutoFill();
    }
  }, [loading]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Settings...</div>;

  return (
    <div className="px-6 lg:px-12 py-8">
      {alert && (
        <div className="mb-4 rounded-md bg-blue-50 border border-blue-200 px-4 py-2 text-xs text-blue-700">
          {alert}
        </div>
      )}

      {mode === "profile" ? (
        <>
          <div className="flex justify-end mb-4">
            <button
              onClick={handleAutoFill}
              disabled={autoFilling}
              className="flex items-center gap-2 px-6 py-2 bg-white text-black border border-gray-300 text-xs font-semibold rounded-full shadow-sm hover:bg-gray-50 transition-all disabled:opacity-50"
            >
              {autoFilling ? "⏳ Processing..." : " Auto-fill with Resume"}
            </button>
          </div>

          <div className="border rounded-2xl bg-white shadow-sm p-8 overflow-visible relative">
            <div className="flex bg-gray-100 rounded-full p-1 mb-6">
              {[
                { id: "personal", label: "Personal Details" },
                { id: "account", label: "Account Settings" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex-1 py-2 text-xs rounded-full ${profileTab === tab.id ? "bg-white shadow font-semibold" : "text-gray-500"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl p-5 mb-6 text-white bg-gradient-to-r from-teal-500 to-sky-600">
              <p className="font-semibold mb-2">Note</p>
              <p className="text-xs">Complete your profile to stay active on the platform.</p>
            </div>

            {profileTab === "personal" && (
              <div className="space-y-6">
                <FormRow
                  label="Full Name"
                  placeholder="Enter name"
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  error={errors.fullName}
                />
                <FormRow
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  error={errors.email}
                />
                <FormRow
                  label="Phone Number"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  error={errors.phone}
                />

                <div>
                  <p className="text-xs text-gray-600 mb-1">Gender</p>
                  <div className="flex gap-6 text-sm">
                    {["male", "female", "na"].map((g) => (
                      <label key={g} className="flex gap-2 items-center">
                        <input
                          type="radio"
                          checked={profile.gender === g}
                          onChange={() => setProfile({ ...profile, gender: g })}
                          className="accent-indigo-500"
                        />
                        {g === "na" ? "Not Specified" : g.charAt(0).toUpperCase() + g.slice(1)}
                      </label>
                    ))}
                  </div>
                </div>

                <FormRow
                  label="Address"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  error={errors.address}
                />

                <FormRow
                  label="Native Language"
                  value={profile.nativeLanguage}
                  onChange={(e) => setProfile({ ...profile, nativeLanguage: e.target.value })}
                  error={errors.nativeLanguage}
                  withSuggestions
                  options={INDIAN_LANGUAGES}
                />

                <div>
                  <label className="text-xs text-gray-600">A brief Introduction</label>
                  <textarea
                    rows="4"
                    className={`mt-1 w-full border px-3 py-2 rounded-lg text-sm focus:ring focus:ring-indigo-300 ${errors.bio ? "border-red-400" : ""}`}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  />
                  {errors.bio && <p className="mt-1 text-[11px] text-red-500">{errors.bio}</p>}
                </div>

                <FormRow
                  label="Facebook URL"
                  placeholder="Enter Facebook URL"
                  value={profile.facebook}
                  onChange={(e) => setProfile({ ...profile, facebook: e.target.value })}
                  error={errors.facebook}
                />
                <FormRow
                  label="WhatsApp Number"
                  placeholder="Enter WhatsApp Number"
                  value={profile.whatsapp}
                  onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
                  error={errors.whatsapp}
                />

                <div className="pt-2">
                  <button
                    onClick={handleSaveProfile}
                    className="px-8 py-2 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-medium"
                  >
                    Save Profile
                  </button>
                </div>

                <div className="rounded-2xl bg-[#F9F9F9] border border-gray-200 p-6 mt-8">
                  <p className="text-sm font-semibold text-gray-700 mb-4">Resume Highlights</p>
                  <div className="w-full flex justify-center mb-6">
                    <div className="flex bg-white rounded-full p-1 text-[11px] space-x-2">
                      {["education", "experience", "certificates"].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setResumeTab(tab)}
                          className={`px-6 py-2 rounded-full capitalize ${resumeTab === tab ? "bg-[#5454D4] text-white font-semibold" : "text-gray-600"}`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {resumeTab === "education" ? (
                    <div className="space-y-4">
                      {resumeEntries.map((edu) => (
                        <div key={edu.id} className="relative rounded-xl border bg-white px-4 py-3">
                          <button
                            onClick={() => handleDeleteEducation(edu.id)}
                            className="absolute top-2 right-3 text-red-400 hover:text-red-600"
                          >
                            ✕
                          </button>
                          <p className="font-semibold text-sm">{edu.degree}</p>
                          <p className="text-xs text-gray-500">{edu.institute} — {edu.city}</p>
                          <p className="text-[10px] text-gray-400 mt-1">{edu.startDate} - {edu.ongoing ? "Present" : edu.endDate}</p>
                        </div>
                      ))}
                      <button
                        onClick={() => setMode("addEducation")}
                        className="w-full py-2 border-2 border-dashed rounded-xl text-xs text-indigo-500 font-medium hover:bg-indigo-50"
                      >
                        + Add New Education
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-xs text-gray-400">Section coming soon...</div>
                  )}
                </div>
              </div>
            )}

            {profileTab === "account" && (
              <div ref={accountRef} className="space-y-10">
                {/* --- UPDATE PASSWORD --- */}
                <div className="border rounded-2xl bg-[#F9F9F9] p-8 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">Update your password</h3>
                    <p className="text-[11px] text-gray-500">You can reset your password from here. Choose the best password</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 block mb-1">Update Password</label>
                      <input
                        type="password"
                        placeholder="Entre New Password"
                        className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-100 outline-none border-gray-200"
                        value={passwords.new}
                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 block mb-1">Re-Entre New Password</label>
                      <input
                        type="password"
                        placeholder="Re-Entre New Password"
                        className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-100 outline-none border-gray-200"
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                      />
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500">Save & update the latest changes to the live</p>
                  <button
                    onClick={() => handleSaveAccount("password")}
                    className="px-8 py-2.5 rounded-lg bg-[#6366F1] text-white text-xs font-semibold shadow-sm hover:bg-indigo-600 transition-colors"
                  >
                    Save & Update
                  </button>
                </div>

                {/* --- EMAIL --- */}
                <div className="px-2">
                  <label className="text-xs font-medium text-gray-700 block mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-100 outline-none border-gray-200"
                    value={profile.email}
                    readOnly
                  />
                </div>

                {/* --- TIME ZONE --- */}
                <div className="border-t pt-8 px-2 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">Update your Time Zone</h3>
                    <p className="text-[11px] text-gray-500">Stay on schedule by updating your time zone settings easily.</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 block mb-1">Time</label>
                    <input
                      type="text"
                      placeholder="Aisa/Kolkata"
                      className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-100 outline-none border-gray-200"
                      value={timeZone}
                      onChange={(e) => setTimeZone(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => handleSaveAccount("timezone")}
                    className="px-8 py-2.5 rounded-lg bg-[#6366F1] text-white text-xs font-semibold shadow-sm hover:bg-indigo-600 transition-colors"
                  >
                    Save & Update
                  </button>
                </div>

                {/* --- GOOGLE CALENDAR --- */}
                <div className="border-t pt-8 px-2 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">Link Your Google Calendar</h3>
                    <p className="text-[11px] text-gray-500">Link yout google calendar to sync all your lessons with your personal schedule</p>
                  </div>

                  <div className="border rounded-2xl p-6 bg-white space-y-3">
                    <p className="text-xs text-gray-500">Currently connected account</p>
                    <p className="text-sm font-semibold text-gray-800">{googleAccount || "nanikarthik439@gmail.com"}</p>
                    <button
                      onClick={() => setAlert("Google Calendar integration stub")}
                      className="flex items-center gap-2 px-4 py-2 border rounded-full text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors border-gray-200"
                    >
                      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-4 h-4" />
                      Disconnect Google calendar
                    </button>
                  </div>
                </div>

                {/* --- LESSON REMINDER --- */}
                <div className="border-t pt-8 px-2 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">Remind me before a lesson</h3>
                    <p className="text-[11px] text-gray-500">How fair in advance would you like us to send a reminder before your scheduled lesson?</p>
                  </div>

                  <div className="space-y-3">
                    {[
                      "15 before a lesson",
                      "30 before a lesson",
                      "60 before a lesson",
                      "24 hours before a lesson"
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="radio"
                            name="reminder"
                            className="sr-only"
                            checked={selectedReminder === option}
                            onChange={() => setSelectedReminder(option)}
                          />
                          <div className={`w-4 h-4 rounded-full border-2 transition-colors ${selectedReminder === option ? "border-[#6366F1]" : "border-gray-300"}`}></div>
                          {selectedReminder === option && (
                            <div className="absolute w-2 h-2 rounded-full bg-[#6366F1]"></div>
                          )}
                        </div>
                        <span className="text-xs text-gray-700 font-medium">{option}</span>
                      </label>
                    ))}
                  </div>

                  <div className="pt-2">
                    <p className="text-[11px] text-gray-500 mb-3">Save & update the latest changes to the live</p>
                    <button
                      onClick={() => handleSaveAccount("reminder")}
                      className="px-8 py-2.5 rounded-lg bg-[#6366F1] text-white text-xs font-semibold shadow-sm hover:bg-indigo-600 transition-colors"
                    >
                      Save & Update
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <AddEducationForm onSave={handleSaveEducation} onCancel={() => setMode("profile")} />
      )}
    </div>
  );
}

function FormRow({ label, type = "text", placeholder, value, onChange, error, withSuggestions, options }) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const filtered = withSuggestions && value ? options.filter(o => o.toLowerCase().includes(value.toLowerCase())).slice(0, 5) : [];

  return (
    <div className="relative mb-4">
      <label className="text-xs text-gray-600 block mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e);
          if (withSuggestions) setShowSuggestions(true);
        }}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        className={`w-full border px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 outline-none ${error ? "border-red-400" : "border-gray-200"}`}
      />
      {showSuggestions && filtered.length > 0 && (
        <div className="absolute left-0 right-0 top-full bg-white border rounded shadow-lg z-50">
          {filtered.map(opt => (
            <div key={opt} className="px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm" onMouseDown={() => { onChange({ target: { value: opt } }); setShowSuggestions(false); }}>
              {opt}
            </div>
          ))}
        </div>
      )}
      {error && <p className="text-[10px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function AddEducationForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ degree: "", institute: "", country: "India", city: "", startDate: "", endDate: "", ongoing: false });
  const [errors, setErrors] = useState({});

  const handleSave = () => {
    const e = {};
    if (!form.degree) e.degree = "Required";
    if (!form.institute) e.institute = "Required";
    if (!form.startDate) e.startDate = "Required";
    setErrors(e);
    if (Object.keys(e).length === 0) onSave(form);
  };

  return (
    <div className="bg-white border rounded-2xl p-8 shadow-sm">
      <h2 className="text-lg font-bold mb-6">Add Education</h2>
      <div className="space-y-4">
        <FormRow label="Degree Name" value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })} error={errors.degree} />
        <FormRow label="University / Institute" value={form.institute} onChange={e => setForm({ ...form, institute: e.target.value })} error={errors.institute} />
        <div className="grid grid-cols-2 gap-4">
          <FormRow label="Start Date" type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} error={errors.startDate} />
          {!form.ongoing && <FormRow label="End Date" type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.ongoing} onChange={e => setForm({ ...form, ongoing: e.target.checked })} />
          Currently Studying
        </label>
      </div>
      <div className="mt-8 flex gap-4">
        <button onClick={handleSave} className="bg-indigo-600 text-white px-8 py-2 rounded-full text-sm">Save</button>
        <button onClick={onCancel} className="border px-8 py-2 rounded-full text-sm">Cancel</button>
      </div>
    </div>
  );
}
