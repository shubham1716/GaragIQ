
import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  IndianRupee,
  Boxes,
  X,
} from "lucide-react";

const initialParts = [
  {
    id: 1,
    name: "Engine Oil 5W-30",
    category: "Engine Oil",
    partNumber: "EO-530",
    purchasePrice: 450,
    sellingPrice: 600,
    quantity: 20,
    minStock: 5,
  },
  {
    id: 2,
    name: "Oil Filter",
    category: "Filters",
    partNumber: "OF-101",
    purchasePrice: 180,
    sellingPrice: 250,
    quantity: 3,
    minStock: 5,
  },
  {
    id: 3,
    name: "Air Filter",
    category: "Filters",
    partNumber: "AF-205",
    purchasePrice: 250,
    sellingPrice: 350,
    quantity: 12,
    minStock: 4,
  },
  {
    id: 4,
    name: "Brake Pads",
    category: "Brakes",
    partNumber: "BP-301",
    purchasePrice: 700,
    sellingPrice: 950,
    quantity: 2,
    minStock: 5,
  },
  {
    id: 5,
    name: "Coolant",
    category: "Other",
    partNumber: "CL-401",
    purchasePrice: 300,
    sellingPrice: 450,
    quantity: 15,
    minStock: 5,
  },
];

const emptyForm = {
  name: "",
  category: "Other",
  partNumber: "",
  purchasePrice: "",
  sellingPrice: "",
  quantity: "",
  minStock: "",
};

export default function Inventory() {
  const [parts, setParts] = useState(initialParts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const totalParts = parts.length;

  const lowStock = parts.filter(
    (part) => part.quantity <= part.minStock
  ).length;

  const totalStock = parts.reduce(
    (total, part) => total + part.quantity,
    0
  );

  const stockValue = parts.reduce(
    (total, part) => total + part.quantity * part.purchasePrice,
    0
  );

  const categories = [
    "All",
    "Engine Oil",
    "Filters",
    "Brakes",
    "Electrical",
    "Tyres",
    "Other",
  ];

  const filteredParts = parts.filter((part) => {
    const matchesSearch =
      part.name.toLowerCase().includes(search.toLowerCase()) ||
      part.partNumber.toLowerCase().includes(search.toLowerCase()) ||
      part.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      part.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const openAddModal = () => {
    setEditingPart(null);
    setFormData(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (part) => {
    setEditingPart(part);
    setFormData({
      name: part.name,
      category: part.category,
      partNumber: part.partNumber,
      purchasePrice: String(part.purchasePrice),
      sellingPrice: String(part.sellingPrice),
      quantity: String(part.quantity),
      minStock: String(part.minStock),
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

    const partData = {
      ...formData,
      name: formData.name.trim(),
      partNumber: formData.partNumber.trim(),
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice: Number(formData.sellingPrice),
      quantity: Number(formData.quantity),
      minStock: Number(formData.minStock),
    };

    if (editingPart) {
      setParts((prev) =>
        prev.map((part) =>
          part.id === editingPart.id
            ? { ...part, ...partData }
            : part
        )
      );
    } else {
      setParts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...partData,
        },
      ]);
    }

    setModalOpen(false);
    setEditingPart(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this spare part?"
    );

    if (confirmed) {
      setParts((prev) => prev.filter((part) => part.id !== id));
    }
  };

  const getStockStatus = (part) => {
    if (part.quantity === 0) {
      return {
        label: "Out of Stock",
        color: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
      };
    }

    if (part.quantity <= part.minStock) {
      return {
        label: "Low Stock",
        color: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
      };
    }

    return {
      label: "In Stock",
      color: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
    };
  };

  const formInputClass =
    "w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-colors";

  return (
    <div className="space-y-6 text-gray-800 dark:text-gray-200">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Inventory
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Manage spare parts and stock levels
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
        >
          <Plus size={18} />
          Add Spare Part
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Parts"
          value={totalParts}
          icon={<Package size={22} />}
          color="blue"
        />

        <StatCard
          title="Total Stock Units"
          value={totalStock}
          icon={<Boxes size={22} />}
          color="purple"
        />

        <StatCard
          title="Low Stock Items"
          value={lowStock}
          icon={<AlertTriangle size={22} />}
          color="amber"
        />

        <StatCard
          title="Stock Value"
          value={`₹${stockValue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={22} />}
          color="green"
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
            placeholder="Search parts, part number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      {/* Inventory Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden transition-colors">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-800 dark:text-white">
            Spare Parts List
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filteredParts.length} parts found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              <tr>
                <th className="text-left px-5 py-3">Part Name</th>
                <th className="text-left px-5 py-3">Part Number</th>
                <th className="text-left px-5 py-3">Category</th>
                <th className="text-left px-5 py-3">Purchase Price</th>
                <th className="text-left px-5 py-3">Selling Price</th>
                <th className="text-left px-5 py-3">Stock</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-center px-5 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredParts.map((part) => {
                const status = getStockStatus(part);

                return (
                  <tr
                    key={part.id}
                    className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                  >
                    <td className="px-5 py-4 font-medium text-gray-800 dark:text-gray-100">
                      {part.name}
                    </td>

                    <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                      {part.partNumber || "—"}
                    </td>

                    <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                      {part.category}
                    </td>

                    <td className="px-5 py-4 text-gray-800 dark:text-gray-200">
                      ₹{part.purchasePrice.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4 text-gray-800 dark:text-gray-200">
                      ₹{part.sellingPrice.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-gray-800 dark:text-gray-100">
                        {part.quantity}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500 ml-1">
                        / Min {part.minStock}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEditModal(part)}
                          className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-lg transition"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(part.id)}
                          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredParts.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-12 text-gray-400 dark:text-gray-500"
                  >
                    No spare parts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto transition-colors">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {editingPart ? "Edit Spare Part" : "Add Spare Part"}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Enter spare part details below
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <FormField label="Part Name *">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter part name"
                    required
                    className={formInputClass}
                  />
                </FormField>

                <FormField label="Part Number">
                  <input
                    name="partNumber"
                    value={formData.partNumber}
                    onChange={handleChange}
                    placeholder="Enter part number"
                    className={formInputClass}
                  />
                </FormField>

                <FormField label="Category *">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={formInputClass}
                  >
                    <option>Engine Oil</option>
                    <option>Filters</option>
                    <option>Brakes</option>
                    <option>Electrical</option>
                    <option>Tyres</option>
                    <option>Other</option>
                  </select>
                </FormField>

                <FormField label="Purchase Price (₹) *">
                  <input
                    name="purchasePrice"
                    type="number"
                    min="0"
                    value={formData.purchasePrice}
                    onChange={handleChange}
                    placeholder="0"
                    required
                    className={formInputClass}
                  />
                </FormField>

                <FormField label="Selling Price (₹) *">
                  <input
                    name="sellingPrice"
                    type="number"
                    min="0"
                    value={formData.sellingPrice}
                    onChange={handleChange}
                    placeholder="0"
                    required
                    className={formInputClass}
                  />
                </FormField>

                <FormField label="Current Quantity *">
                  <input
                    name="quantity"
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter stock quantity"
                    required
                    className={formInputClass}
                  />
                </FormField>

                <FormField label="Minimum Stock Alert *">
                  <input
                    name="minStock"
                    type="number"
                    min="0"
                    value={formData.minStock}
                    onChange={handleChange}
                    placeholder="Minimum stock quantity"
                    required
                    className={formInputClass}
                  />
                </FormField>
              </div>

              {/* Modal Footer */}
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
                  {editingPart ? "Update Part" : "Save Part"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* Stat Card */
function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400",
    purple: "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
    amber: "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
    green: "bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400",
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between">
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
