import { useState } from "react";

export default function MultiSelect({
  label,
  options,
  values,
  setValues,
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = options.filter(
    (opt) =>
      opt.toLowerCase().includes(query.toLowerCase()) &&
      !values.includes(opt)
  );

  return (
    <div className="relative">
      <label className="block text-sm font-medium mb-2">{label}</label>

      <div
        className="border rounded-lg px-4 py-3 bg-gray-50 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {values.length === 0 ? (
          <span className="text-gray-400">Select languages</span>
        ) : (
          <div className="flex flex-wrap gap-2">
            {values.map((lang) => (
              <span
                key={lang}
                className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs"
              >
                {lang}
              </span>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div className="absolute z-20 mt-2 w-full bg-white border rounded-lg shadow-lg max-h-52 overflow-y-auto">
          <input
            type="text"
            placeholder="Type to search..."
            className="w-full px-3 py-2 border-b outline-none text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {filtered.map((opt) => (
            <div
              key={opt}
              onClick={() => {
                setValues([...values, opt]);
                setQuery("");
              }}
              className="px-4 py-2 hover:bg-indigo-50 cursor-pointer text-sm"
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
