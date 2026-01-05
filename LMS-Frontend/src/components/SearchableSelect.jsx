import { useState } from "react";

export default function SearchableSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Select option",
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative">
      <label className="block text-sm font-medium mb-2">{label}</label>

      <div
        className="border rounded-lg px-4 py-3 cursor-pointer bg-gray-50"
        onClick={() => setOpen(!open)}
      >
        {value || placeholder}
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

          {filtered.length === 0 && (
            <p className="px-4 py-2 text-sm text-gray-500">
              No results found
            </p>
          )}

          {filtered.map((opt) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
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
