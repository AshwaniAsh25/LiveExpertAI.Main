import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
import heroAvatar from "../assets/hero-avatar.jpeg";

import { HiChevronDown, HiX } from "react-icons/hi";
import avatarPlaceholder from "../assets/avatar-placeholder.png";

// ================= MODULE ICONS =================
import reactJs from "../assets/modules/react-js.png";
import nodeJs from "../assets/modules/nodejs.png";
import python from "../assets/modules/python.png";
import sql from "../assets/modules/sql.png";
import mongoDb from "../assets/modules/mongo-db.png";
import javaScript from "../assets/modules/java-script.png";
import java from "../assets/modules/java.png";
import microsoftPowerApps from "../assets/modules/microsoft-power-apps.png";
import microsoftCopilot from "../assets/modules/microsoft-copilot.png";
import powerBI from "../assets/modules/powerbi.png";
import sales from "../assets/modules/sales.png";
import crm from "../assets/modules/crm.png";

import airbnb from "../assets/home/airbnb.svg";
import amazon from "../assets/home/amazon.svg";
import facebook from "../assets/home/facebook.svg";
import google from "../assets/home/google.svg";
import microsoft from "../assets/home/microsoft.svg";
import slack from "../assets/home/slack.svg";
import spotify from "../assets/home/spotify.svg";
import stripe from "../assets/home/stripe.svg";

import heroImg from "../assets/home/hero.png";

import step1 from "../assets/home/step-1.jpg";
import step2 from "../assets/home/step-2.webp";
import step3 from "../assets/home/step-3.jpg";
import step4 from "../assets/home/step-4.webp";
import step5 from "../assets/home/step-5.jpg";
import step6 from "../assets/home/step-6.png";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const brandLogos = [
    airbnb,
    slack,
    amazon,
    stripe,
    google,
    microsoft,
    spotify,
    facebook,
  ];
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [selectedTutor, setSelectedTutor] = useState(null);
  const [topTutors, setTopTutors] = useState([]);

  useEffect(() => {
    const fetchTopTutors = async () => {
      try {
        // Fetch top 4 rated tutors
        const res = await api.get("/tutors?sortBy=rating_desc&page=1&pageSize=4");
        if (res.data?.data?.items && res.data.data.items.length > 0) {
          const mappedTutors = res.data.data.items.map(t => ({
            id: t.id,
            image: t.profileImageUrl || heroAvatar,
            name: t.fullName,
            rating: t.averageRating.toFixed(1)
          }));
          setTopTutors(mappedTutors);
        } else {
          throw new Error("No tutors found");
        }
      } catch (err) {
        console.log("Using mock top-rated tutors (hero section)", err);
        // FALLBACK: 4 High-quality mock tutors
        setTopTutors([
          { id: 1, image: heroAvatar, name: "Dr. Sarah", rating: 5.0 },
          { id: 2, image: step1, name: "John Doe", rating: 4.9 },
          { id: 3, image: step2, name: "Anita Raj", rating: 4.8 },
          { id: 4, image: step3, name: "Michael Chen", rating: 5.0 },
        ]);
      }
    };
    fetchTopTutors();
  }, []);

  const modules = [
    { name: "React JS", icon: reactJs },
    { name: "Node.js", icon: nodeJs },
    { name: "Python", icon: python },
    { name: "SQL", icon: sql },
    { name: "MongoDB", icon: mongoDb },
    { name: "JavaScript", icon: javaScript },
    { name: "Java", icon: java },
    { name: "Power Apps", icon: microsoftPowerApps },
    { name: "Copilot", icon: microsoftCopilot },
    { name: "Power BI", icon: powerBI },
    { name: "Sales", icon: sales },
    { name: "CRM", icon: crm },
  ];



  const tutors = [
    {
      id: 1,
      image: step1,
      name: "Finance & Operations",
      role: "Functional Consultant",
      badges: ["MB-310", "MB-300"],
      company: "Microsoft",
      companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png",
      flag: "https://flagcdn.com/20x15/in.png",
      bgColor: "bg-white",
      categoryIcon: powerBI
    },
    {
      id: 2,
      image: step2,
      name: "Project Operations",
      role: "Techno-Functional Consultant",
      badges: ["MB-910", "MB-920"],
      company: "Ford",
      companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/200px-Ford_logo_flat.svg.png",
      flag: "https://flagcdn.com/20x15/za.png",
      bgColor: "bg-white",
      categoryIcon: microsoftPowerApps
    },
    {
      id: 3,
      image: step3,
      name: "Marketing Automation",
      role: "Marketing Specialist",
      badges: ["MB-220", "PL-100"],
      company: "Amazon",
      companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/200px-Amazon_logo.svg.png",
      flag: "https://flagcdn.com/20x15/jp.png",
      bgColor: "bg-white",
      categoryIcon: sales
    },
    {
      id: 4,
      image: step4,
      name: "Field Service",
      role: "Developer",
      badges: ["MB-240", "PL-200"],
      company: "LEGO",
      companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/200px-LEGO_logo.svg.png",
      flag: "https://flagcdn.com/20x15/au.png",
      bgColor: "bg-white",
      categoryIcon: crm
    },
    {
      id: 5,
      image: step5,
      name: "Supply Chain Management",
      role: "Solution Architect",
      badges: ["MB-330", "MB-500"],
      company: "Nestlé",
      companyLogo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d8/Nestl%C3%A9.svg/200px-Nestl%C3%A9.svg.png",
      flag: "https://flagcdn.com/20x15/gb.png",
      bgColor: "bg-white",
      categoryIcon: microsoftCopilot
    },
    {
      id: 6,
      image: step6,
      name: "Sales & CRM",
      role: "CRM Specialist",
      badges: ["MB-210", "PL-400"],
      company: "Salesforce",
      companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/200px-Salesforce.com_logo.svg.png",
      flag: "https://flagcdn.com/20x15/us.png",
      bgColor: "bg-white",
      categoryIcon: crm
    },
  ];

  const faqs = [
    {
      question: "How do I join the LiveExpert.Ai platform as an expert?",
      answer:
        "You can apply by submitting your profile, certifications, and experience. Our team reviews every application thoroughly before onboarding.",
    },
    {
      question: "What types of projects are available on LiveExpert.Ai?",
      answer:
        "Projects range from short-term consulting and implementations to long-term enterprise LiveExpert.ai engagements.",
    },
    {
      question: "How does LiveExpert.Ai support my career growth?",
      answer:
        "We provide access to high-quality projects, continuous learning opportunities, and long-term client relationships.",
    },
    {
      question: "Does LiveExpert.Ai offer remote work opportunities?",
      answer:
        "Yes, most projects are remote-first, offering flexible work arrangements across locations.",
    },
    {
      question: "What are the benefits of joining LiveExpert.Ai?",
      answer:
        "You gain access to vetted projects, competitive compensation, flexible schedules, and professional growth opportunities.",
    },
  ];


  return (
    <div className="w-full overflow-x-hidden">

      {/* ================= HERO SECTION ================= */}
      <div
        className="
  relative overflow-hidden
  pt-[88px] md:pt-[96px] 
  pb-12 md:pb-16
     text-center px-4
    bg-gradient-to-br
    from-[#f3f0ff]
via-[#e9e4ff]
to-[#f9f7ff]

  "
      >

        {/* SOFT BLUR GLOWS */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[360px] h-[360px] bg-indigo-200/30 rounded-full blur-3xl" />


        {/* Heading */}
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight px-2">
          Get upskilled by professional, experienced Tutors through out{" "}
          <span className="text-indigo-700">LiveExpert.AI </span>
          Platform.
        </h1>

        {/* Sub text */}
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base px-4">
          Expert-led live training that focuses on real-worlds skills, practical guidance, and career growth
        </p>

        <div className="flex justify-center mt-6 relative z-10">
          <div className="flex -space-x-4 items-center">

            {topTutors.map((tutor) => (
              <img
                key={tutor.id}
                src={tutor.image}
                alt={tutor.name || "Tutor"}
                title={tutor.name ? `${tutor.name} (${tutor.rating}⭐)` : "Top Rated Tutor"}
                onClick={() => {
                  const targetId = tutor.id || 1;
                  if (!user) {
                    navigate("/login", { state: { from: `/tutor-profile/${targetId}` } });
                  } else {
                    navigate(`/tutor-profile/${targetId}`);
                  }
                }}
                className="
          w-12 h-12
          rounded-full
          object-cover
          border-2 border-white
          cursor-pointer hover:scale-110 transition-transform
          shadow-sm
        "
              />
            ))}

            {/* + icon */}
            <div
              className="
        w-12 h-12
        rounded-full
        bg-black text-white
        flex items-center justify-center
        text-lg font-semibold
        border-2 border-white
      "
            >
              +
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 relative z-10">
          <button
            onClick={() => navigate("/available-courses")}
            className="w-full sm:w-auto bg-black text-white px-8 py-3 rounded-md flex items-center justify-center gap-3 group transition-all"
          >
            Available Courses
            <span className="text-xl leading-none transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>

          <button
            onClick={() => navigate("/find-tutor")}
            className="w-full sm:w-auto bg-black text-white px-8 py-3 rounded-md flex items-center justify-center gap-3 group transition-all"
          >
            Schedule Session
            <span className="text-xl leading-none transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>

      {/* ================= TUTORS SECTION ================= */}
      <section className="bg-white pt-8 pb-6">

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Your Success Starts with the{" "}
            <span className="text-indigo-600">Right Mentor.</span>
          </h2>
          <p className="text-gray-500 mt-2">
            Qualified professionals delivering high-quality education.
          </p>
        </div>

        {/* Slider Wrapper */}
        <div className="relative max-w-7xl mx-auto px-6">

          {/* LEFT BUTTON */}
          <button
            onClick={() => {
              document.getElementById("tutor-slider").scrollBy({
                left: -350,
                behavior: "smooth",
              });
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
                 bg-white shadow-lg p-2 rounded-full hover:bg-gray-100"
          >
            <HiChevronLeft size={24} />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => {
              document.getElementById("tutor-slider").scrollBy({
                left: 350,
                behavior: "smooth",
              });
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
                 bg-white shadow-lg p-2 rounded-full hover:bg-gray-100"
          >
            <HiChevronRight size={24} />
          </button>

          {/* HORIZONTAL SCROLL AREA */}
          <div
            id="tutor-slider"
            className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth px-10 py-4"
          >
            {tutors.map((tutor) => (
              <div
                key={tutor.id}
                className="group min-w-[220px] max-w-[220px] flex-shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
                data-aos="fade-up"
              >
                {/* IMAGE SECTION WITH WHITE BACKGROUND */}
                <div className="bg-white pt-4 pb-0 px-4 relative">

                  {/* Professional Photo */}
                  <img
                    src={tutor.image}
                    alt={tutor.name}
                    className="w-full h-48 object-cover object-top rounded-t-2xl"
                  />

                  {/* Category Icon - Half In/Half Out at Bottom Left */}
                  <div className="absolute -bottom-3 left-4 w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center p-1.5">
                    <img src={tutor.categoryIcon} alt="category" className="w-full h-full object-contain" />
                  </div>
                </div>

                {/* CONTENT SECTION */}
                <div className="p-4 space-y-2.5">
                  {/* Title */}
                  <h3 className="font-bold text-gray-900 text-sm leading-tight">
                    {tutor.name}
                  </h3>

                  {/* Role/Subtitle */}
                  <p className="text-xs text-gray-500">
                    {tutor.role}
                  </p>

                  {/* Certification Badges - Outlined Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tutor.badges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white text-blue-600 text-[10px] font-semibold rounded-full border-2 border-blue-200"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Worked With Section */}
                  <div className="pt-2.5">
                    <p className="text-[10px] text-gray-900 font-semibold mb-2">
                      Worked with:
                    </p>
                    <div className="flex items-center justify-between">
                      <img
                        src={tutor.companyLogo}
                        alt={tutor.company}
                        className="h-5 object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      <img
                        src={tutor.flag}
                        alt="country"
                        className="w-6 h-4 object-cover rounded-sm"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>
        <div className="mt-4" />
      </section>


      {/* ================= TALENT SOLUTIONS (STICKY LEFT) ================= */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24">

          {/* LEFT SIDE — STICKY */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h3 className="text-4xl md:text-4xl font-bold leading-tight text-gray-800">
              Expert Talent That Helps You Grow With LiveExpert.ai
            </h3>

            <p className="mt-4 text-gray-600 text-base leading-relaxed max-w-lg">
              Whether you’re launching new learning experiences or scaling existing solutions,
              we connect you with trained LiveExpert.ai specialists who are ready to contribute
              from day one. From single experts to full teams, we make building and scaling effortless.
            </p>

            <button
              onClick={() => navigate("/find-tutor")}
              className="mt-6 bg-black text-white px-8 py-4 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors inline-flex items-center gap-2"
            >
              Book a session
              <span className="text-lg">→</span>
            </button>
          </div>

          {/* RIGHT SIDE — SCROLLABLE */}
          <div className="relative">

            <div
              className="
          flex flex-col gap-6
          max-h-[600px]
          overflow-y-auto
          pr-4
          no-scrollbar
        "
            >
              {/* CARD 1 */}
              <div className="rounded-2xl bg-[#f3e2e2] p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-green-400 rounded-full" />
                </div>
                <h4 className="font-semibold mb-2">On-Demand Live Experts</h4>
                <p className="text-sm text-gray-600">
                  Get instant access to LiveExpert.ai specialists and support on demand—available remotely, 24/7 .
                  Whether you need short-term guidance, ongoing expert support, we adapt to your needs seamlessly.
                </p>
              </div>

              {/* CARD 2 */}
              <div className="rounded-2xl bg-[#e3ebf5] p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-indigo-400 rounded-full" />
                </div>
                <h4 className="font-semibold mb-2">Guided Learning & Tutor Support</h4>
                <p className="text-sm text-gray-600">
                  Get structured academic guidance from experienced tutors aligned with your syllabus and learning goals.
                  From daily study support to long-term mentorship, we help students learn with clarity and confidence.
                </p>
              </div>

              {/* CARD 3 */}
              <div className="rounded-2xl bg-[#f3e2e2] p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-green-400 rounded-full" />
                </div>
                <h4 className="font-semibold mb-2">Personalized Study Support</h4>
                <p className="text-sm text-gray-600">
                  Our tutors provide one-on-one guidance tailored to each student’s learning pace and academic needs.
                  Whether it’s homework help, concept clarity, or exam preparation, we’re here at every step.
                </p>
              </div>

              {/* CARD 4 */}
              <div className="rounded-2xl bg-[#f3e2e2] p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-green-400 rounded-full" />
                </div>
                <h4 className="font-semibold mb-2">Tutor-Led Learning Programs</h4>
                <p className="text-sm text-gray-600">
                  Learn under the guidance of qualified tutors who mentor students through concepts, practice, and assessments.
                  We focus on understanding, not memorization
                </p>
              </div>

              {/* CARD 5 */}
              <div className="rounded-2xl bg-[#f3e2e2] p-8 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-green-400 rounded-full" />
                </div>
                <h4 className="font-semibold mb-2">Complete Learning Support</h4>
                <p className="text-sm text-gray-600">
                  Live tutors, structured lessons,
                  and continuous academic guidance—everything students need to succeed in their studies
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GRADIENT BANNER SECTION ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div
            className="
        relative
        rounded-3xl
        bg-gradient-to-r from-indigo-600 to-purple-300
        px-10 py-16
        grid grid-cols-1 lg:grid-cols-2
        gap-12
        items-center
        overflow-hidden
      "
          >
            {/* LEFT CONTENT */}
            <div className="text-white">
              <h3 className="text-2xl md:text-3xl font-semibold leading-snug">
                “Your learning, guided by a dedicated expert.”
              </h3>

              <p className="mt-4 text-white/90 max-w-md text-sm">
                Personal tutors deliver customized lessons aligned with each
                student’s pace. Learning is guided through clear explanations
                and practical understanding. Designed to improve confidence,
                performance, and skill mastery.
              </p>

              <button
                onClick={async () => {
                  try {
                    const res = await api.get("/subscription/status");
                    if (res.data?.subscribed) {
                      navigate("/book-session/1");
                    } else {
                      navigate("/subscription");
                    }
                  } catch (err) {
                    console.error("Subscription check failed:", err);
                    navigate("/subscription");
                  }
                }}
                className="mt-8 bg-white text-indigo-600 px-6 py-3 rounded-md text-sm font-medium hover:bg-indigo-50 transition-colors shadow-sm"
              >
                Book a Session
              </button>
            </div>

            {/* RIGHT IMAGE AREA */}
            <div className="relative flex justify-center lg:justify-end">

              {/* IMAGE CIRCLE */}
              <div className="relative">
                <div className="w-64 h-64 rounded-full bg-white overflow-hidden shadow-lg">
                  <img
                    src={heroImg}
                    alt="Expert"
                    className="w-full h-full object-cover"
                  />
                </div>


                {/* Decorative corner */}
                <div className="absolute -top-2 -right-2 w-16 h-16 bg-orange-300 rounded-bl-full" />
              </div>

              {/* FLOATING MESSAGE */}
              <div
                className="
            absolute
            bottom-6
            right-6
            bg-white
            rounded-xl
            px-4 py-3
            shadow-md
            flex items-start gap-2
            text-xs
            max-w-[200px]
          "
              >
                <span className="w-4 h-4 rounded-full bg-orange-400 flex-shrink-0 mt-1" />
                <p className="text-gray-700">
                  One call, one expert – done. It’s that easy.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DYNAMIC MODULES SECTION ================= */}
      <section className="py-24 bg-[#f5f7fb]">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-14">
            <p className="text-indigo-600 text-sm font-medium">
              Dynamic Modules
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              Explore By Modules
            </h2>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {modules.map((module, index) => (
              <div
                key={index}
                className="
            group
            bg-white
            rounded-2xl
            h-28
            flex
            flex-col
            items-center
            justify-center
            gap-2
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-2
            hover:shadow-xl
            cursor-pointer
          "
              >
                {/* Icon */}
                <div
                  className="
              w-12 h-12
              flex items-center justify-center
              transition-all duration-300
              group-hover:scale-110
              group-hover:rotate-3
            "
                >
                  <img
                    src={module.icon}
                    alt={module.name}
                    className="
                w-full h-full object-contain
                transition-all duration-300
                group-hover:drop-shadow-[0_12px_25px_rgba(99,102,241,0.35)]
              "
                  />
                </div>

                {/* Name */}
                <p className="
            text-xs
            font-medium
            text-gray-700
            text-center
            group-hover:text-indigo-600
            transition
          ">
                  {module.name}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ================= BRAND LOGOS AUTO SCROLL ================= */}
      <section className="bg-white py-16 overflow-hidden">
        <div className="relative w-full">

          {/* TRACK */}
          <div className="flex w-max animate-marquee items-center gap-20">

            {/* FIRST SET */}
            {brandLogos.map((logo, index) => (
              <img
                key={`logo-1-${index}`}
                src={logo}
                alt="brand"
                className="h-5 md:h-7 object-contain opacity-80 hover:opacity-100 transition"
              />
            ))}

            {/* DUPLICATE SET (for infinite loop) */}
            {brandLogos.map((logo, index) => (
              <img
                key={`logo-2-${index}`}
                src={logo}
                alt="brand"
                className="h-7 md:h-7 object-contain opacity-80 hover:opacity-100 transition"
              />
            ))}

          </div>
        </div>
      </section>


      {/* ================= FAQs SECTION ================= */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            FAQs
          </h2>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <FAQItem key={index} faq={faq} />
            ))}
          </div>

        </div>
      </section>

      {/* ================= FAQ FOOTER TEXT ================= */}
      <section className="bg-white pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <ul className="list-disc pl-6">
            <li className="text-gray-700 text-base leading-relaxed">
              <span className="font-medium">By joining LiveExpert.ai</span>, you gain access
              to premier LiveExpert.ai opportunities, competitive compensation, flexible
              working arrangements, continuous professional development, and a
              supportive community of experts. We are dedicated to helping you achieve
              your career goals.
            </li>
          </ul>
        </div>
      </section>
      {/* ================= TUTOR PROFILE CARD MODAL ================= */}
      {selectedTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm relative overflow-hidden animate-fadeIn"
            data-aos="zoom-in"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedTutor(null)}
              className="absolute top-3 right-3 p-2 bg-black/10 hover:bg-black/20 rounded-full transition z-10"
            >
              <HiX className="w-5 h-5 text-gray-700" />
            </button>

            {/* Header / Image */}
            <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                <img
                  src={selectedTutor.image}
                  alt={selectedTutor.title}
                  className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
                />
              </div>
            </div>

            {/* Content */}
            <div className="pt-12 pb-6 px-6 text-center">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedTutor.title}
              </h3>
              <p className="text-sm text-indigo-600 font-medium mb-1">
                {selectedTutor.role}
              </p>
              <p className="text-xs text-gray-500 mb-4">
                Worked at {selectedTutor.company}
              </p>

              {/* Fake Stats */}
              <div className="flex justify-center gap-6 mb-6 text-sm text-gray-600 border-t pt-4">
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">4.9 ⭐</span>
                  <span className="text-xs">Rating</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">120+</span>
                  <span className="text-xs">Sessions</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">5 Yrs</span>
                  <span className="text-xs">Exp</span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/book-session/${selectedTutor.id}`, { state: { tutor: selectedTutor } })}
                className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition shadow-lg"
              >
                View Full Profile & Book
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-400 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <div className="flex items-start gap-3">
          <span className="text-xl leading-none mt-1">•</span>
          <span className="text-lg text-gray-600">
            {faq.question}
          </span>
        </div>

        <HiChevronDown
          className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <p className="pl-8 pr-2 text-gray-500 text-sm leading-relaxed">
          {faq.answer}
        </p>
      )}
    </div>
  );
}
