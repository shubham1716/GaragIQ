
import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Receipt,
  IndianRupee,
  CheckCircle,
  Clock,
  X,
  Eye,
  Printer,
} from "lucide-react";

const initialInvoices = [
  {
    id: 1,
    invoiceNo: "INV-1001",
    date: "2026-11-28",
    customer: "Rahul Sharma",
    phone: "9876543210",
    vehicle: "Tata Nexon",
    registration: "HR29AB1234",
    partsDescription: "Engine Oil, Oil Filter",
    partsAmount: 1800,
    labourDescription: "Oil Change Service",
    labourAmount: 500,
    discount: 100,
    gst: 18,
    paidAmount: 2596,
  },
  {
    id: 2,
    invoiceNo: "INV-1002",
    date: "2026-11-27",
    customer: "Aman Verma",
    phone: "9876543211",
    vehicle: "Maruti Swift",
    registration: "HR51CD5678",
    partsDescription: "Brake Pads",
    partsAmount: 2500,
    labourDescription: "Brake Replacement",
    labourAmount: 700,
    discount: 0,
    gst: 18,
    paidAmount: 0,
  },
  {
    id: 3,
    invoiceNo: "INV-1003",
    date: "2026-11-26",
    customer: "Neha Singh",
    phone: "9876543212",
    vehicle: "Hyundai i20",
    registration: "HR26EF9012",
    partsDescription: "Air Filter, Coolant",
    partsAmount: 900,
    labourDescription: "General Service",
    labourAmount: 800,
    discount: 100,
    gst: 18,
    paidAmount: 1000,
  },
];

const emptyForm = {
  date: new Date().toISOString().split("T")[0],
  customer: "",
  phone: "",
  vehicle: "",
  registration: "",
  partsDescription: "",
  partsAmount: "",
  labourDescription: "",
  labourAmount: "",
  discount: "0",
  gst: "18",
  paidAmount: "0",
};

function calculateInvoice(invoice) {
  const parts = Number(invoice.partsAmount) || 0;
  const labour = Number(invoice.labourAmount) || 0;
  const discount = Number(invoice.discount) || 0;
  const gstRate = Number(invoice.gst) || 0;
  const paid = Number(invoice.paidAmount) || 0;

  const subtotal = parts + labour;
  const taxableAmount = Math.max(0, subtotal - discount);
  const gstAmount = taxableAmount * (gstRate / 100);
  const total = taxableAmount + gstAmount;
  const balance = Math.max(0, total - paid);

  let status = "Unpaid";

  if (paid >= total && total > 0) {
    status = "Paid";
  } else if (paid > 0) {
    status = "Partial";
  }

  return {
    subtotal,
    taxableAmount,
    gstAmount,
    total,
    balance,
    status,
  };
}

function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Invoices() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const invoiceTotals = invoices.map((invoice) => ({
    ...invoice,
    ...calculateInvoice(invoice),
  }));

  const totalAmount = invoiceTotals.reduce(
    (sum, invoice) => sum + invoice.total,
    0
  );

  const paidAmount = invoiceTotals.reduce(
    (sum, invoice) => sum + Math.min(invoice.paidAmount, invoice.total),
    0
  );

  const pendingAmount = invoiceTotals.reduce(
    (sum, invoice) => sum + invoice.balance,
    0
  );

  const paidInvoices = invoiceTotals.filter(
    (invoice) => invoice.status === "Paid"
  ).length;

  const filteredInvoices = invoiceTotals.filter((invoice) => {
    const query = search.toLowerCase();

    const matchesSearch =
      invoice.invoiceNo.toLowerCase().includes(query) ||
      invoice.customer.toLowerCase().includes(query) ||
      invoice.phone.includes(query) ||
      invoice.registration.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingInvoice(null);
    setFormData({ ...emptyForm });
    setModalOpen(true);
  };

  const openEditModal = (invoice) => {
    setEditingInvoice(invoice);

    setFormData({
      date: invoice.date,
      customer: invoice.customer,
      phone: invoice.phone,
      vehicle: invoice.vehicle,
      registration: invoice.registration,
      partsDescription: invoice.partsDescription,
      partsAmount: String(invoice.partsAmount),
      labourDescription: invoice.labourDescription,
      labourAmount: String(invoice.labourAmount),
      discount: String(invoice.discount),
      gst: String(invoice.gst),
      paidAmount: String(invoice.paidAmount),
    });

    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const invoiceData = {
      ...formData,
      customer: formData.customer.trim(),
      phone: formData.phone.trim(),
      vehicle: formData.vehicle.trim(),
      registration: formData.registration.trim().toUpperCase(),
      partsDescription: formData.partsDescription.trim(),
      labourDescription: formData.labourDescription.trim(),
      partsAmount: Number(formData.partsAmount) || 0,
      labourAmount: Number(formData.labourAmount) || 0,
      discount: Number(formData.discount) || 0,
      gst: Number(formData.gst) || 0,
      paidAmount: Number(formData.paidAmount) || 0,
    };

    const totals = calculateInvoice(invoiceData);

    if (invoiceData.discount > invoiceData.partsAmount + invoiceData.labourAmount) {
      alert("Discount cannot be greater than subtotal.");
      return;
    }

    if (invoiceData.paidAmount > totals.total) {
      alert("Paid amount cannot be greater than invoice total.");
      return;
    }

    if (editingInvoice) {
      setInvoices((prev) =>
        prev.map((invoice) =>
          invoice.id === editingInvoice.id
            ? { ...invoice, ...invoiceData }
            : invoice
        )
      );
    } else {
      const nextNumber =
        Math.max(
          1000,
          ...invoices.map((invoice) =>
            Number(invoice.invoiceNo.replace("INV-", "")) || 0
          )
        ) + 1;

      setInvoices((prev) => [
        ...prev,
        {
          id: Date.now(),
          invoiceNo: `INV-${nextNumber}`,
          ...invoiceData,
        },
      ]);
    }

    setModalOpen(false);
    setEditingInvoice(null);
    setFormData({ ...emptyForm });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      setInvoices((prev) => prev.filter((invoice) => invoice.id !== id));
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      Paid: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
      Unpaid: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
      Partial: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
    };

    return styles[status] || "";
  };

  const inputClass =
    "w-full px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-colors";

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 text-gray-800 dark:text-gray-200">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Invoices
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage customer billing and payments
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          <Plus size={18} />
          Create Invoice
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Invoices"
          value={invoices.length}
          icon={<Receipt size={22} />}
          color="blue"
        />

        <StatCard
          title="Total Billed"
          value={formatCurrency(totalAmount)}
          icon={<IndianRupee size={22} />}
          color="purple"
        />

        <StatCard
          title="Amount Received"
          value={formatCurrency(paidAmount)}
          icon={<CheckCircle size={22} />}
          color="green"
        />

        <StatCard
          title="Pending Amount"
          value={formatCurrency(pendingAmount)}
          icon={<Clock size={22} />}
          color="amber"
        />
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-4 flex flex-col md:flex-row gap-3 transition-colors">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice, customer, phone, vehicle..."
            className={`${inputClass} pl-10`}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={inputClass}
        >
          <option value="All">All Payment Status</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Partial">Partial</option>
        </select>
      </div>

      {/* Invoice Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden transition-colors">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-800 dark:text-white">
            Invoice List
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filteredInvoices.length} invoices found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              <tr>
                <th className="text-left px-5 py-3">Invoice No.</th>
                <th className="text-left px-5 py-3">Date</th>
                <th className="text-left px-5 py-3">Customer</th>
                <th className="text-left px-5 py-3">Vehicle</th>
                <th className="text-left px-5 py-3">Total</th>
                <th className="text-left px-5 py-3">Paid</th>
                <th className="text-left px-5 py-3">Balance</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-center px-5 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-blue-600 dark:text-blue-400">
                    {invoice.invoiceNo}
                  </td>

                  <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                    {formatDate(invoice.date)}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800 dark:text-gray-100">
                      {invoice.customer}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {invoice.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      {invoice.vehicle}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {invoice.registration}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-800 dark:text-gray-100">
                    {formatCurrency(invoice.total)}
                  </td>

                  <td className="px-5 py-4 text-green-600 dark:text-green-400">
                    {formatCurrency(invoice.paidAmount)}
                  </td>

                  <td className="px-5 py-4 text-amber-600 dark:text-amber-400">
                    {formatCurrency(invoice.balance)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusStyle(invoice.status)}`}
                    >
                      {invoice.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setViewInvoice(invoice)}
                        title="View Invoice"
                        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => openEditModal(invoice)}
                        title="Edit Invoice"
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(invoice.id)}
                        title="Delete Invoice"
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center py-12 text-gray-400 dark:text-gray-500">
                    No invoices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Invoice Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-3xl rounded-2xl shadow-xl max-h-[92vh] overflow-y-auto transition-colors">

            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {editingInvoice ? "Edit Invoice" : "Create New Invoice"}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Enter customer, service and payment details
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-5">

              {/* Customer Details */}
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
                  Customer & Vehicle Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Customer Name *">
                    <input
                      name="customer"
                      value={formData.customer}
                      onChange={handleChange}
                      placeholder="Customer name"
                      required
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Phone Number *">
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Vehicle Name">
                    <input
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      placeholder="e.g. Tata Nexon"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Registration Number">
                    <input
                      name="registration"
                      value={formData.registration}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          registration: e.target.value.toUpperCase(),
                        }))
                      }
                      placeholder="HR29AB1234"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Invoice Date *">
                    <input
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </FormField>
                </div>
              </div>

              {/* Charges */}
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
                  Parts & Labour Charges
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Spare Parts Description">
                    <input
                      name="partsDescription"
                      value={formData.partsDescription}
                      onChange={handleChange}
                      placeholder="e.g. Engine oil, filter"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Parts Amount (₹)">
                    <input
                      name="partsAmount"
                      type="number"
                      min="0"
                      value={formData.partsAmount}
                      onChange={handleChange}
                      placeholder="0"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Labour Description">
                    <input
                      name="labourDescription"
                      value={formData.labourDescription}
                      onChange={handleChange}
                      placeholder="e.g. General servicing"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Labour Amount (₹)">
                    <input
                      name="labourAmount"
                      type="number"
                      min="0"
                      value={formData.labourAmount}
                      onChange={handleChange}
                      placeholder="0"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Discount (₹)">
                    <input
                      name="discount"
                      type="number"
                      min="0"
                      value={formData.discount}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="GST (%)">
                    <input
                      name="gst"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.gst}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </FormField>

                  <FormField label="Amount Paid (₹)">
                    <input
                      name="paidAmount"
                      type="number"
                      min="0"
                      value={formData.paidAmount}
                      onChange={handleChange}
                      placeholder="0"
                      className={inputClass}
                    />
                  </FormField>
                </div>
              </div>

              {/* Live Calculation */}
              <InvoiceSummary data={formData} />

              {/* Footer */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                >
                  {editingInvoice ? "Update Invoice" : "Save Invoice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice View Modal */}
      {viewInvoice && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-2xl rounded-2xl shadow-xl max-h-[92vh] overflow-y-auto transition-colors">

            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800 print:hidden">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                Invoice Details
              </h2>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  <Printer size={16} />
                  Print
                </button>

                <button
                  onClick={() => setViewInvoice(null)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="invoice-print-area p-6 md:p-8">
              <div className="flex justify-between items-start gap-4 border-b border-gray-200 dark:border-gray-700 pb-5">
                <div>
                  <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    GaragIQ
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Garage Management & Service
                  </p>
                </div>

                <div className="text-right">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    INVOICE
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {viewInvoice.invoiceNo}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(viewInvoice.date)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Bill To
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {viewInvoice.customer}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {viewInvoice.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Vehicle Details
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {viewInvoice.vehicle || "—"}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {viewInvoice.registration || "—"}
                  </p>
                </div>
              </div>

              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800">
                    <th className="text-left p-3 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      Description
                    </th>
                    <th className="text-right p-3 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      Amount
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className="p-3 border border-gray-200 dark:border-gray-700">
                      <p className="font-medium text-gray-800 dark:text-gray-100">
                        Spare Parts
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {viewInvoice.partsDescription || "—"}
                      </p>
                    </td>
                    <td className="p-3 text-right border border-gray-200 dark:border-gray-700">
                      {formatCurrency(viewInvoice.partsAmount)}
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 border border-gray-200 dark:border-gray-700">
                      <p className="font-medium text-gray-800 dark:text-gray-100">
                        Labour Charges
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        {viewInvoice.labourDescription || "—"}
                      </p>
                    </td>
                    <td className="p-3 text-right border border-gray-200 dark:border-gray-700">
                      {formatCurrency(viewInvoice.labourAmount)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="flex justify-end mt-5">
                <div className="w-full max-w-xs space-y-2 text-sm">
                  <SummaryRow
                    label="Subtotal"
                    value={formatCurrency(calculateInvoice(viewInvoice).subtotal)}
                  />
                  <SummaryRow
                    label="Discount"
                    value={`- ${formatCurrency(viewInvoice.discount)}`}
                  />
                  <SummaryRow
                    label={`GST (${viewInvoice.gst}%)`}
                    value={formatCurrency(calculateInvoice(viewInvoice).gstAmount)}
                  />

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-2">
                    <SummaryRow
                      label="Grand Total"
                      value={formatCurrency(calculateInvoice(viewInvoice).total)}
                      bold
                    />
                  </div>

                  <SummaryRow
                    label="Amount Paid"
                    value={formatCurrency(viewInvoice.paidAmount)}
                  />

                  <SummaryRow
                    label="Balance Due"
                    value={formatCurrency(calculateInvoice(viewInvoice).balance)}
                    bold
                    color="text-red-600 dark:text-red-400"
                  />
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Payment Status
                </p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(calculateInvoice(viewInvoice).status)}`}
                >
                  {calculateInvoice(viewInvoice).status}
                </span>
              </div>

              <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-5">
                Thank you for choosing GaragIQ!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          .invoice-print-area,
          .invoice-print-area * {
            visibility: visible !important;
          }
          .invoice-print-area {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            padding: 20px !important;
            background: white !important;
            color: black !important;
          }
          .invoice-print-area * {
            color: black !important;
            border-color: #ddd !important;
          }
        }
      `}</style>
    </div>
  );
}

/* Stats Card */
function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400",
    purple: "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
    green: "bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400",
    amber: "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mt-2">
            {value}
          </h3>
        </div>

        <div className={`p-3 rounded-xl ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

/* Form Field */
function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

/* Live Invoice Summary */
function InvoiceSummary({ data }) {
  const totals = calculateInvoice(data);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-2 transition-colors">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
        Invoice Summary
      </h3>

      <SummaryRow
        label="Subtotal"
        value={formatCurrency(totals.subtotal)}
      />

      <SummaryRow
        label="Discount"
        value={`- ${formatCurrency(data.discount)}`}
      />

      <SummaryRow
        label={`GST (${data.gst || 0}%)`}
        value={formatCurrency(totals.gstAmount)}
      />

      <div className="border-t border-gray-200 dark:border-gray-700 pt-2">
        <SummaryRow
          label="Grand Total"
          value={formatCurrency(totals.total)}
          bold
        />
      </div>

      <SummaryRow
        label="Paid Amount"
        value={formatCurrency(data.paidAmount)}
      />

      <SummaryRow
        label="Balance Due"
        value={formatCurrency(totals.balance)}
        bold
        color="text-red-600 dark:text-red-400"
      />

      <div className="pt-2">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
            totals.status === "Paid"
              ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
              : totals.status === "Partial"
              ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
              : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
          }`}
        >
          {totals.status}
        </span>
      </div>
    </div>
  );
}

/* Summary Row */
function SummaryRow({ label, value, bold = false, color = "" }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={`text-gray-500 dark:text-gray-400 ${
          bold ? "font-semibold text-gray-800 dark:text-gray-100" : ""
        }`}
      >
        {label}
      </span>

      <span
        className={`${bold ? "font-bold text-gray-800 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"} ${color}`}
      >
        {value}
      </span>
    </div>
  );
}
