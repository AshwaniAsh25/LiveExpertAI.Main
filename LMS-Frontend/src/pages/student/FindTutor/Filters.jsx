export default function Filters({ filters, setFilters }) {

  const update = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white py-8 space-y-6">

      {/* DROPDOWNS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={filters.subjectGroup}
          onChange={(e) => update("subjectGroup", e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option value="">Choose Subject Group</option>
          <option value="science">Science</option>
          <option value="maths">Maths</option>
          <option value="computer">Sap</option>
        </select>

        {/* ✅ TUTOR LOCATION (REPLACED PRICE RANGE) */}
        <select
          value={filters.tutorLocation}
          onChange={(e) => update("tutorLocation", e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option value="">Tutor Location</option>
          <option value="hyderabad">Hyderabad</option>
          <option value="bangalore">Bangalore</option>
          <option value="chennai">Chennai</option>
          <option value="delhi">Delhi</option>
          <option value="online">kerala</option>
        </select>

        <select
          value={filters.language}
          onChange={(e) => update("language", e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option value="">Select Language</option>
          <option value="eng">ENG</option>
        </select>
      </div>


      {/* SECOND ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          value={filters.keyword}
          onChange={(e) => update("keyword", e.target.value)}
          placeholder="Search by keyword"
          className="border rounded-lg px-4 py-3"
        />

        {/* Price Range Filter */}
        <select
          value={filters.priceRange}
          onChange={(e) => update("priceRange", e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option value="">Price Range</option>
          <option value="0-500">₹0 - ₹500</option>
          <option value="500-1000">₹500 - ₹1,000</option>
          <option value="1000-2000">₹1,000 - ₹2,000</option>
          <option value="2000-5000">₹2,000 - ₹5,000</option>
          <option value="5000+">₹5,000+</option>
        </select>
      </div>

    </div>
  );
}
