export default function InvoiceFilter({ filter, setFilter }) {
  return (
    <div className="relative">
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border rounded-lg px-4 py-2 text-sm bg-gray-50 cursor-pointer"
      >
        <option value="all">All Invoice</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
}
