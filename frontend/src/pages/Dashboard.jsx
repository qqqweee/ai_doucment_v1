import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getInvoices } from "../services/invoiceApi";

function Dashboard() {
  const navigate = useNavigate();

  const [invoices, setInvoices] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [totalInvoices, setTotalInvoices] = useState(0);

  useEffect(() => {
    fetchInvoices();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetchInvoices(debouncedSearch);
  }, [debouncedSearch, page]);

  const fetchInvoices = async (searchValue = "") => {
    try {
      const response = await getInvoices(searchValue, page);

      setInvoices(response.data);

      setTotalPages(response.pagination.totalPages);

      setTotalInvoices(response.pagination.totalInvoices);
    } catch (error) {
      console.log(error);

      alert("Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Invoice Dashboard</h1>

          <Link
            to="/upload"
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Upload Invoice
          </Link>
          
          <Link
            to="/manual-invoice"
            className="bg-black text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
          >
            Create Manual Invoice
          </Link>
        </div>

        <input
          type="text"
          placeholder="Search by invoice number or vendor..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);

            setPage(1);
          }}
          className="w-full border p-3 rounded-lg mb-6"
        />

        <p className="mb-4 text-gray-600">Total Invoices: {totalInvoices}</p>

        {invoices.length === 0 ? (
          <p>No invoices found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3 text-left">Invoice No</th>

                  <th className="p-3 text-left">Vendor</th>

                  <th className="p-3 text-left">Date</th>

                  <th className="p-3 text-left">Amount</th>
                </tr>
              </thead>

              <tbody>
                {invoices.map((invoice) => (
                  <tr
                    key={invoice._id}
                    onClick={() => navigate(`/invoice/${invoice._id}`)}
                    className="border-t hover:bg-gray-100 cursor-pointer"
                  >
                    <td className="p-3">{invoice.invoiceNumber?.value}</td>

                    <td className="p-3">{invoice.vendor?.value}</td>

                    <td className="p-3">{invoice.invoiceDate?.value}</td>

                    <td className="p-3">{invoice.totalAmount?.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="bg-black text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
              >
                Previous
              </button>

              <span className="flex items-center font-semibold">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page === totalPages}
                className="bg-black text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
