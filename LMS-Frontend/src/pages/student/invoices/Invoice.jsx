import { useState } from "react";
import InvoiceTable from "./InvoiceTable";
import InvoiceFilter from "./InvoiceFilter";

/* ✅ MOCK DATA (backend-ready placeholder) */
const MOCK_INVOICES = [
  {
    invoiceId: "INV-1001",
    date: "2025-01-15",
    transactionId: "TXN-90876",
    item: "Physics Tuition",
    tutorName: "Rahul Verma",
    status: "completed",
  },
  {
    invoiceId: "INV-1002",
    date: "2025-01-20",
    transactionId: "TXN-56432",
    item: "Maths Tuition",
    tutorName: "Ananya Sharma",
    status: "pending",
  },
];

export default function Invoice() {
  const [filter, setFilter] = useState("all");
  const [invoices, setInvoices] = useState(MOCK_INVOICES);

  /* ✅ Filter logic (same logic backend will use) */
  const filteredInvoices =
    filter === "all"
      ? invoices
      : invoices.filter(inv => inv.status === filter);

  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6 w-full">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Invoice</h2>

        <InvoiceFilter filter={filter} setFilter={setFilter} />
      </div>

      {/* TABLE */}
      <InvoiceTable invoices={filteredInvoices} />
    </div>
  );
}
