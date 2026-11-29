
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  ClipboardList,
  Wrench,
  CheckCircle,
  IndianRupee,
  Eye,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const initialJobs = [
  {
    id: 1,
    jobNo: "JOB-1001",
    customer: "Rahul Sharma",
    phone: "9876543210",
    vehicle: "Maruti Suzuki Swift",
    registration: "HR29AB1234",
    service: "General Service",
    complaint: "Engine oil change and general servicing",
    mechanic: "Amit",
    labour: 800,
    parts: 1500,
    status: "In Progress",
    date: "2026-11-28",
  },
  {
    id: 2,
    jobNo: "JOB-1002",
    customer: "Aman Verma",
    phone: "9876543211",
    vehicle: "Hyundai i20",
    registration: "HR51CD5678",
    service: "Brake Repair",
    complaint: "Brake noise while driving",
    mechanic: "Rajesh",
    labour: 500,
    parts: 1200,
    status: "Inspection",
    date: "2026-11-28",
  },
  {
    id: 3,
    jobNo: "JOB-1003",
    customer: "Neha Singh",
    phone: "9876543212",
    vehicle: "Honda Activa 6G",
    registration: "HR26EF9012",
    service: "Repair",
    complaint: "Scooter not starting properly",
    mechanic: "Vikas",
    labour: 400,
    parts: 600,
    status: "Ready",
    date: "2026-11-27",
  },
];

const statuses = [
  "Received",
  "Inspection",
  "Waiting for Parts",
  "In Progress",
  "Ready",
  "Delivered",
];

const emptyForm = {
  customer: "",
  phone: "",
  vehicle: "",
  registration: "",
  service: "",
  complaint: "",
  mechanic: "",
  labour: "",
  parts: "",
  status: "Received",
};

const statusStyle = {
  Received: "bg-blue-100 text-blue-700",
  Inspection: "bg-purple-100 text-purple-700",
  "Waiting for Parts": "bg-orange-100 text-orange-700",
  "In Progress": "bg-yellow-100 text-yellow-800",
  Ready: "bg-green-100 text-green-700",
  Delivered: "bg-gray-100 text-gray-700",
};

const inputStyle =
  "w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function JobCards() {
    const location = useLocation();
    const navigate = useNavigate();
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [viewJob, setViewJob] = useState(null);
  const [formData, setFormData] = useState({ ...emptyForm });
  useEffect(() => {
    if (location.state?.openCreate) {
      setEditingJob(null);
      setFormData({ ...emptyForm });
      setModalOpen(true);
  
      // Signal ko remove kar do taaki refresh par modal dobara na khule
      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location.state, location.pathname, navigate]);

  const totalJobs = jobs.length;

  const activeJobs = jobs.filter(
    (job) => job.status !== "Delivered"
  ).length;

  const readyJobs = jobs.filter(
    (job) => job.status === "Ready"
  ).length;

  const totalValue = jobs.reduce(
    (sum, job) => sum + Number(job.labour) + Number(job.parts),
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const filteredJobs = jobs.filter((job) => {
    const text = search.toLowerCase().trim();

    const matchesSearch =
      job.jobNo.toLowerCase().includes(text) ||
      job.customer.toLowerCase().includes(text) ||
      job.vehicle.toLowerCase().includes(text) ||
      job.registration.toLowerCase().includes(text) ||
      job.mechanic.toLowerCase().includes(text);

    const matchesStatus =
      filterStatus === "All" || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingJob(null);
    setFormData({ ...emptyForm });
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setFormData({
      customer: job.customer,
      phone: job.phone,
      vehicle: job.vehicle,
      registration: job.registration,
      service: job.service,
      complaint: job.complaint,
      mechanic: job.mechanic,
      labour: job.labour,
      parts: job.parts,
      status: job.status,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingJob(null);
    setFormData({ ...emptyForm });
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

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    const preparedData = {
      ...formData,
      labour: Number(formData.labour || 0),
      parts: Number(formData.parts || 0),
    };

    if (editingJob) {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === editingJob.id
            ? { ...job, ...preparedData }
            : job
        )
      );
    } else {
      const newJob = {
        ...preparedData,
        id: Date.now(),
        jobNo: `JOB-${1000 + jobs.length + 1}`,
        date: new Date().toISOString().slice(0, 10),
      };

      setJobs((prev) => [newJob, ...prev]);
    }

    closeModal();
  };

  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job card?")) {
      setJobs((prev) => prev.filter((job) => job.id !== id));
    }
  };

  const updateStatus = (id, status) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, status } : job
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Job Cards
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage vehicle repairs and workshop services
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg"
        >
          <Plus size={18} />
          Create Job Card
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Job Cards"
          value={totalJobs}
          icon={<ClipboardList size={21} />}
          color="blue"
        />

        <StatCard
          title="Active Jobs"
          value={activeJobs}
          icon={<Wrench size={21} />}
          color="orange"
        />

        <StatCard
          title="Ready for Delivery"
          value={readyJobs}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <StatCard
          title="Total Job Value"
          value={formatCurrency(totalValue)}
          icon={<IndianRupee size={21} />}
          color="purple"
        />
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row gap-3 md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job, customer, vehicle..."
            className={`${inputStyle} pl-10`}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none"
        >
          <option value="All">All Statuses</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left p-4">Job Card</th>
                <th className="text-left p-4">Customer / Vehicle</th>
                <th className="text-left p-4">Service</th>
                <th className="text-left p-4">Mechanic</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-semibold text-blue-600">
                      {job.jobNo}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {job.date}
                    </p>
                  </td>

                  <td className="p-4">
                    <p className="font-medium text-gray-800">
                      {job.customer}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {job.vehicle} · {job.registration}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {job.phone}
                    </p>
                  </td>

                  <td className="p-4">
                    <p>{job.service}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {job.complaint}
                    </p>
                  </td>

                  <td className="p-4">{job.mechanic}</td>

                  <td className="p-4 font-semibold">
                    {formatCurrency(
                      Number(job.labour) + Number(job.parts)
                    )}
                  </td>

                  <td className="p-4">
                    <select
                      value={job.status}
                      onChange={(e) =>
                        updateStatus(job.id, e.target.value)
                      }
                      className={`rounded-full px-2.5 py-1.5 text-xs font-medium border-0 outline-none ${statusStyle[job.status]}`}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-1">
                      <button
                        onClick={() => setViewJob(job)}
                        title="View"
                        className="p-2 rounded hover:bg-blue-50 text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => openEditModal(job)}
                        title="Edit"
                        className="p-2 rounded hover:bg-yellow-50 text-yellow-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteJob(job.id)}
                        title="Delete"
                        className="p-2 rounded hover:bg-red-50 text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-500">
                    No job cards found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-xl font-semibold">
                {editingJob ? "Edit Job Card" : "Create Job Card"}
              </h2>

              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Customer Name">
                  <input
                    name="customer"
                    value={formData.customer}
                    onChange={handleChange}
                    placeholder="Customer name"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Customer Phone">
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Vehicle Name">
                  <input
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleChange}
                    placeholder="Vehicle name"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Registration Number">
                  <input
                    name="registration"
                    value={formData.registration}
                    onChange={handleChange}
                    placeholder="HR29AB1234"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Service Type">
                  <input
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    placeholder="General Service"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Assigned Mechanic">
                  <input
                    name="mechanic"
                    value={formData.mechanic}
                    onChange={handleChange}
                    placeholder="Mechanic name"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Labour Charges (₹)">
                  <input
                    type="number"
                    min="0"
                    name="labour"
                    value={formData.labour}
                    onChange={handleChange}
                    placeholder="0"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Parts Cost (₹)">
                  <input
                    type="number"
                    min="0"
                    name="parts"
                    value={formData.parts}
                    onChange={handleChange}
                    placeholder="0"
                    required
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Job Status">
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField label="Customer Complaint">
                <textarea
                  name="complaint"
                  value={formData.complaint}
                  onChange={handleChange}
                  placeholder="Describe the vehicle problem..."
                  rows={3}
                  required
                  className={inputStyle}
                />
              </FormField>

              <div className="bg-blue-50 p-4 rounded-lg flex justify-between items-center">
                <span className="font-medium text-gray-700">
                  Estimated Total
                </span>

                <span className="text-xl font-bold text-blue-700">
                  {formatCurrency(
                    Number(formData.labour || 0) +
                    Number(formData.parts || 0)
                  )}
                </span>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingJob ? "Update Job Card" : "Save Job Card"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewJob && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold">Job Card Details</h2>
              <button
                onClick={() => setViewJob(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <DetailRow label="Job Number" value={viewJob.jobNo} />
              <DetailRow label="Customer" value={viewJob.customer} />
              <DetailRow label="Phone" value={viewJob.phone} />
              <DetailRow label="Vehicle" value={viewJob.vehicle} />
              <DetailRow label="Registration" value={viewJob.registration} />
              <DetailRow label="Service" value={viewJob.service} />
              <DetailRow label="Complaint" value={viewJob.complaint} />
              <DetailRow label="Mechanic" value={viewJob.mechanic} />
              <DetailRow label="Labour" value={formatCurrency(viewJob.labour)} />
              <DetailRow label="Parts" value={formatCurrency(viewJob.parts)} />
              <DetailRow
                label="Total"
                value={formatCurrency(Number(viewJob.labour) + Number(viewJob.parts))}
              />
              <DetailRow label="Status" value={viewJob.status} />
              <DetailRow label="Date" value={viewJob.date} />
            </div>

            <button
              onClick={() => setViewJob(null)}
              className="w-full mt-5 bg-gray-100 hover:bg-gray-200 rounded-lg py-2.5"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Stat Card
function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800 mt-2">
            {value}
          </h3>
        </div>

        <div className={`p-3 rounded-lg ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Form Field
function FormField({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

// Detail Row
function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-800 font-medium text-right break-words">
        {value}
      </span>
    </div>
  );
}
