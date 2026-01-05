import React, { useState, useEffect } from "react";
import invoiceImg from "../../assets/invoice.png";
import { IoChevronDown } from "react-icons/io5";
import { api } from "../../utils/api";

export default function Invoice() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterType, setFilterType] = useState("All Invoices");

  const handleFilterSelect = (value) => {
    setFilterType(value);
    setFilterOpen(false);
  };

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await api.get("/tutor/invoices", {
        params: { status: filterType }
      });
      setInvoices(res.data || []);
    } catch (err) {
      console.error("Using mock invoices data:", err);
      // Fallback mock data for development
      setInvoices([
        {
          id: 1,
          orderId: "ORD001",
          date: "2025-12-15",
          transactionId: "TXN12345",
          item: "Mathematics Lesson",
          studentName: "Steeve Joseph",
          amount: 500,
          status: "Complete"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [filterType]);


  return (

    <div className="bg-white rounded-2xl border shadow-sm p-6 w-full mt-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Invoices</h2>

        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setFilterOpen((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 text-sm hover:bg-gray-200 transition"
          >
            {filterType}
            <IoChevronDown className="text-base" />
          </button>

          {filterOpen && (
            <div className="absolute right-0 mt-2 bg-white shadow-xl rounded-xl border w-40 z-50 text-sm overflow-hidden">
              <button
                onClick={() => handleFilterSelect("All Invoices")}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 transition"
              >
                All Invoices
              </button>
              <button
                onClick={() => handleFilterSelect("Pending")}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 transition"
              >
                Pending
              </button>
              <button
                onClick={() => handleFilterSelect("Complete")}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 transition"
              >
                Complete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        {(!loading && invoices.length === 0 && !error) ? (
          <div className="flex flex-col items-center py-10 px-4">
            <img src={invoiceImg} className="w-40 mb-4 opacity-80" alt="No invoices" />
            <p className="text-gray-500 text-sm">
              No invoices found
            </p>
          </div>
        ) : (
          <table className="min-w-[700px] w-full text-sm">
            <thead>
              <tr className="text-left bg-gray-50 border-b">
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Order ID</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Date</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Transaction ID</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Item</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Student Name</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Amount</th>
                <th className="p-3 whitespace-nowrap font-medium text-gray-600">Status</th>
                <th className="p-3 whitespace-nowrap text-center font-medium text-gray-600">Download</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 whitespace-nowrap">#{inv.orderId}</td>
                  <td className="p-3 whitespace-nowrap">{inv.date}</td>
                  <td className="p-3 whitespace-nowrap">{inv.transactionId}</td>
                  <td className="p-3 whitespace-nowrap">{inv.item}</td>
                  <td className="p-3 whitespace-nowrap">{inv.studentName}</td>
                  <td className="p-3 whitespace-nowrap">₹ {inv.amount}</td>
                  <td className="p-3 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-[11px] font-medium capitalize 
                      ${inv.status === 'Complete' || inv.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3 whitespace-nowrap text-center">
                    <button
                      className="p-2 hover:bg-gray-100 rounded-lg text-blue-600 transition-colors"
                      title="Download Invoice"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {loading && (
          <p className="text-center py-10 text-sm text-gray-500">
            Loading invoices...
          </p>
        )}

        {error && (
          <p className="text-center py-10 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
