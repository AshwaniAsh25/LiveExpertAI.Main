export default function AccountSettings() {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-8">

      {/* PASSWORD */}
      <div>
        <h2 className="text-xl font-semibold mb-1">Change Your Password</h2>
        <p className="text-gray-500 text-sm mb-4">
          You can reset your password from here.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <input className="input" placeholder="Enter new password" />
          <input className="input" placeholder="Re-type new password" />
        </div>

        <div className="flex justify-end mt-4">
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg">
            Update Password
          </button>
        </div>
      </div>

      {/* TIMEZONE */}
      <div>
        <h2 className="text-xl font-semibold mb-1">Update Your Time Zone</h2>
        <p className="text-gray-500 text-sm mb-3">
          Stay on schedule by updating your time zone.
        </p>

        <input className="input w-full" value="Asia/Kolkata" readOnly />
      </div>

      {/* GOOGLE */}
      <div>
        <h2 className="text-xl font-semibold mb-1">Connected Account</h2>

        <div className="flex justify-between items-center border rounded-xl p-4">
          <span className="text-gray-600">xxxxxx123@gmail.com</span>
          <button className="border px-4 py-2 rounded-lg">
            Disconnect Google Calendar
          </button>
        </div>
      </div>

      {/* REMINDER */}
      <div>
        <h2 className="text-xl font-semibold mb-3">Remind me before a lesson</h2>
        <div className="flex flex-wrap gap-6">
          {["15 min", "30 min", "60 min", "24 hours"].map((t) => (
            <label key={t} className="flex items-center gap-2">
              <input type="radio" name="reminder" />
              {t} before lesson
            </label>
          ))}
        </div>
      </div>

    </div>
  );
}
