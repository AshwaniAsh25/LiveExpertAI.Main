export default function InvoiceTable({ invoices }) {
  const handleDownload = (id) => {
    /* 🚀 BACKEND-READY: This will trigger a file download from the server */
    console.log(`Downloading invoice: ${id}`);

    // Once backend is ready, this would be:
    // window.open(`${import.meta.env.VITE_API_URL}/student/invoice/download/${id}`, '_blank');

    alert(`Downloading Invoice ${id}... (Backend connection pending)`);
  };

  if (!invoices || invoices.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
        No invoices found
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[700px] w-full text-sm">
        <thead>
          <tr className="text-left bg-gray-50">
            <th className="p-3 whitespace-nowrap">Order ID</th>
            <th className="p-3 whitespace-nowrap">Date</th>
            <th className="p-3 whitespace-nowrap">Transaction ID</th>
            <th className="p-3 whitespace-nowrap">Item</th>
            <th className="p-3 whitespace-nowrap">Tutor</th>
            <th className="p-3 whitespace-nowrap">Status</th>
            <th className="p-3 whitespace-nowrap text-center">Download</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.invoiceId} className="border-b">
              <td className="p-3 whitespace-nowrap">{inv.invoiceId}</td>
              <td className="p-3 whitespace-nowrap">{inv.date}</td>
              <td className="p-3 whitespace-nowrap">{inv.transactionId}</td>
              <td className="p-3">{inv.item}</td>
              <td className="p-3 whitespace-nowrap">{inv.tutorName}</td>
              <td className="p-3 whitespace-nowrap">
                <span className={`px-2 py-1 rounded-full text-[11px] font-medium capitalize 
                  ${inv.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                  {inv.status}
                </span>
              </td>
              <td className="p-3 whitespace-nowrap text-center">
                <button
                  onClick={() => handleDownload(inv.invoiceId)}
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
    </div>
  );
}
