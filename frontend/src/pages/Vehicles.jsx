
import { useState } from "react";
import {
  CarFront,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  User,
} from "lucide-react";

// Demo customers
const demoCustomers = ["Rahul Sharma", "Aman Verma", "Neha Singh"];

// Brand and model database
const vehicleData = {
  "Tata": [
    "Nexon", "Punch", "Tiago", "Tigor", "Altroz",
    "Harrier", "Safari", "Curvv", "Sierra", "Hexa",
    "Sumo", "Indica", "Nano", "Zest", "Bolt",
  ],
  "Toyota": [
    "Innova Crysta", "Innova Hycross", "Fortuner",
    "Glanza", "Urban Cruiser", "Urban Cruiser Hyryder",
    "Rumion", "Camry", "Hilux", "Land Cruiser",
    "Etios", "Corolla", "Yaris",
  ],
  "Maruti Suzuki": [
    "Swift", "Baleno", "Dzire", "Wagon R", "Alto K10",
    "Alto", "Brezza", "Ertiga", "Fronx", "Grand Vitara",
    "Celerio", "Ignis", "Jimny", "S-Presso",
    "XL6", "Eeco", "Ciaz", "Ritz", "S-Cross",
  ],
  "Mahindra": [
    "Thar", "Thar Roxx", "Scorpio N", "Scorpio Classic",
    "XUV700", "XUV 3XO", "XUV400", "Bolero",
    "Bolero Neo", "XUV300", "XUV500", "Marazzo",
    "BE 6", "XEV 9e", "KUV100", "TUV300",
  ],
  "Hyundai": [
    "Creta", "Venue", "i20", "Grand i10 Nios",
    "Exter", "Verna", "Aura", "Alcazar",
    "Tucson", "Kona", "Santro", "i10",
    "Elantra", "Accent", "Eon",
  ],
  "Honda": [
    "City", "Amaze", "Elevate", "Civic",
    "Jazz", "WR-V", "Brio", "Accord",
    "CR-V", "Mobilio",
  ],
  "Kia": [
    "Seltos", "Sonet", "Carens", "Carens Clavis",
    "EV6", "EV9", "Carnival", "Syros",
  ],
  "MG": [
    "Hector", "Hector Plus", "Astor", "ZS EV",
    "Comet EV", "Gloster", "Cyberster",
  ],
  "Renault": [
    "Kwid", "Triber", "Kiger", "Duster",
    "Lodgy", "Captur",
  ],
  "Nissan": [
    "Magnite", "Kicks", "Sunny", "Terrano",
    "Micra", "X-Trail",
  ],
  "Skoda": [
    "Slavia", "Kushaq", "Superb", "Octavia",
    "Rapid", "Fabia", "Kodiaq", "Laura",
  ],
  "Volkswagen": [
    "Virtus", "Taigun", "Tiguan", "Polo",
    "Vento", "Jetta", "Passat",
  ],
  "BMW": [
    "3 Series", "5 Series", "7 Series",
    "X1", "X3", "X5", "X7", "i4", "iX",
    "2 Series", "M340i",
  ],
  "Mercedes-Benz": [
    "C-Class", "E-Class", "S-Class",
    "A-Class", "GLA", "GLC", "GLE",
    "GLS", "CLA", "EQB", "EQS",
  ],
  "Audi": [
    "A3", "A4", "A6", "A8", "Q3",
    "Q5", "Q7", "Q8", "e-tron",
  ],
  "Jeep": [
    "Compass", "Meridian", "Wrangler",
    "Grand Cherokee",
  ],
  "Volvo": [
    "XC40", "XC60", "XC90", "S60",
    "S90", "C40", "EX30", "EX40",
  ],
  "BYD": [
    "Atto 3", "Seal", "Sealion 7",
    "e6", "Sealion",
  ],
  "Tesla": [
    "Model 3", "Model S", "Model X",
    "Model Y", "Cybertruck",
  ],
  "Citroen": [
    "C3", "C3 Aircross", "C5 Aircross",
    "Basalt", "eC3",
  ],
  "Land Rover": [
    "Defender", "Discovery", "Discovery Sport",
    "Range Rover", "Range Rover Sport",
    "Range Rover Evoque", "Range Rover Velar",
  ],
  "Isuzu": [
    "D-Max", "V-Cross", "MU-X",
  ],
  "Ashok Leyland": [
    "Dost", "Bada Dost", "Partner", "Boss",
  ],
  "Force Motors": [
    "Gurkha", "Traveller", "Trax",
  ],
  "Fiat": [
    "Punto", "Linea", "Palio", "500",
  ],
  "TVS": [
    "Apache RTR 160", "Apache RTR 180",
    "Apache RTR 200", "Apache RR 310",
    "Jupiter", "NTorq", "Radeon",
    "Sport", "XL100", "Ronin", "iQube",
  ],
  "Hero": [
    "Splendor Plus", "Splendor Plus XTEC",
    "HF Deluxe", "Passion Plus", "Glamour",
    "Xtreme 125R", "Xtreme 160R",
    "Xpulse 200", "Destini", "Pleasure Plus",
    "Maestro",
  ],
  "Bajaj": [
    "Pulsar 125", "Pulsar 150", "Pulsar NS160",
    "Pulsar NS200", "Pulsar N250", "Pulsar RS200",
    "Dominar 250", "Dominar 400", "Avenger",
    "Platina", "CT 110", "Chetak",
  ],
  "Royal Enfield": [
    "Classic 350", "Bullet 350", "Hunter 350",
    "Meteor 350", "Interceptor 650",
    "Continental GT 650", "Himalayan",
    "Himalayan 450", "Scram 411", "Super Meteor 650",
    "Shotgun 650", "Bear 650",
  ],
  "Yamaha": [
    "R15", "MT-15", "FZ-S", "FZ",
    "Fascino", "Ray ZR", "Aerox 155",
    "R3", "R7", "RX100",
  ],
  "Suzuki": [
    "Access 125", "Burgman Street",
    "Avenis", "Gixxer", "Gixxer SF",
    "V-Strom SX", "Hayabusa",
  ],
  "KTM": [
    "Duke 125", "Duke 200", "Duke 250",
    "Duke 390", "RC 200", "RC 390",
    "Adventure 390", "Adventure 250",
  ],
  "Ather": [
    "450X", "450S", "Rizta",
  ],
  "Ola Electric": [
    "S1 Pro", "S1 Air", "S1 X",
  ],
  "Aprilia": [
    "SR 125", "SR 160", "RS 457",
    "Tuono 457",
  ],
  "Kawasaki": [
    "Ninja 300", "Ninja 400", "Ninja 650",
    "Ninja ZX-10R", "Z650", "Z900",
    "Versys 650",
  ],
  "Triumph": [
    "Speed 400", "Scrambler 400X",
    "Street Triple", "Bonneville",
    "Tiger 900", "Trident 660",
  ],
  "Harley-Davidson": [
    "X440", "Iron 883", "Street 750",
    "Fat Boy", "Sportster",
  ],
  "Lamborghini": [
    "Urus", "Huracan", "Revuelto",
  ],
  "Porsche": [
    "911", "Cayenne", "Macan",
    "Panamera", "Taycan",
  ],
  "Lexus": [
    "ES", "NX", "RX", "LX",
  ],
  "Mini": [
    "Cooper", "Countryman", "Clubman",
  ],
  "Datsun": [
    "Redi-GO", "GO", "GO+",
  ],
  "Mitsubishi": [
    "Pajero", "Lancer", "Outlander",
  ],
  "Chevrolet": [
    "Beat", "Spark", "Cruze",
    "Sail", "Tavera", "Enjoy",
  ],
};

// Brands list
const vehicleBrands = Object.keys(vehicleData).sort();

// Demo vehicles
const initialVehicles = [
  {
    id: 1,
    customer: "Rahul Sharma",
    registration: "HR29AB1234",
    brand: "Maruti Suzuki",
    model: "Swift",
    type: "Car",
    fuel: "Petrol",
    year: "2022",
  },
  {
    id: 2,
    customer: "Aman Verma",
    registration: "HR51CD5678",
    brand: "Hyundai",
    model: "i20",
    type: "Car",
    fuel: "Petrol",
    year: "2021",
  },
  {
    id: 3,
    customer: "Neha Singh",
    registration: "HR26EF9012",
    brand: "Honda",
    model: "Activa 6G",
    type: "Bike",
    fuel: "Petrol",
    year: "2023",
  },
];

const emptyForm = {
  customer: "",
  registration: "",
  brand: "",
  model: "",
  type: "Car",
  fuel: "Petrol",
  year: "",
};

function Vehicles() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const availableModels = vehicleData[formData.brand] || [];

  const filteredVehicles = vehicles.filter((vehicle) =>
    `${vehicle.customer} ${vehicle.registration} ${vehicle.brand} ${vehicle.model}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Normal inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Registration uppercase
  const handleRegistrationChange = (e) => {
    const uppercaseValue = e.target.value.toUpperCase();

    setFormData((prev) => ({
      ...prev,
      registration: uppercaseValue,
    }));
  };

  // Open Add Form
  const openAddForm = () => {
    setEditingVehicle(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const registration = formData.registration.trim().toUpperCase();

    const duplicate = vehicles.some(
      (vehicle) =>
        vehicle.registration.toLowerCase() === registration.toLowerCase() &&
        vehicle.id !== editingVehicle?.id
    );

    if (duplicate) {
      alert("This vehicle registration number already exists!");
      return;
    }

    const vehicleDataToSave = {
      ...formData,
      registration,
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      id: editingVehicle ? editingVehicle.id : Date.now(),
    };

    if (editingVehicle) {
      setVehicles(
        vehicles.map((vehicle) =>
          vehicle.id === editingVehicle.id
            ? vehicleDataToSave
            : vehicle
        )
      );
    } else {
      setVehicles([...vehicles, vehicleDataToSave]);
    }

    closeForm();
  };

  // Edit
  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);

    setFormData({
      customer: vehicle.customer,
      registration: vehicle.registration,
      brand: vehicle.brand,
      model: vehicle.model,
      type: vehicle.type,
      fuel: vehicle.fuel,
      year: vehicle.year,
    });

    setShowForm(true);
  };

  // Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      setVehicles(vehicles.filter((vehicle) => vehicle.id !== id));
    }
  };

  // Close Form
  const closeForm = () => {
    setShowForm(false);
    setEditingVehicle(null);
    setFormData(emptyForm);
  };

  // Common input classes
  const inputClass =
    "w-full border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-blue-500 transition-colors";

  const labelClass =
    "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <div className="space-y-6 text-gray-800 dark:text-gray-200 transition-colors duration-300">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Vehicles
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage customer vehicles in your garage.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
        >
          <Plus size={18} />
          Add Vehicle
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 p-3 rounded-xl">
              <CarFront size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Vehicles
              </p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {vehicles.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 transition-colors">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400 p-3 rounded-xl">
              <User size={22} />
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Customers with Vehicles
              </p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {new Set(vehicles.map((vehicle) => vehicle.customer)).size}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 transition-colors">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search registration, customer, brand or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`${inputClass} pl-10`}
          />
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-colors">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Vehicle List
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filteredVehicles.length} vehicles found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs uppercase">
              <tr>
                <th className="px-5 py-4">Vehicle</th>
                <th className="px-5 py-4">Registration</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Fuel</th>
                <th className="px-5 py-4">Year</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filteredVehicles.map((vehicle) => (
                <tr
                  key={vehicle.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {vehicle.brand}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {vehicle.model}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1.5 rounded-md text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {vehicle.registration}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {vehicle.customer}
                  </td>

                  <td className="px-5 py-4">
                    <span className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full text-xs font-medium">
                      {vehicle.type}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                    {vehicle.fuel}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                    {vehicle.year}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(vehicle)}
                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-lg transition-colors"
                        title="Edit vehicle"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors"
                        title="Delete vehicle"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-12">
                    <CarFront
                      size={40}
                      className="mx-auto text-gray-300 dark:text-gray-600 mb-3"
                    />
                    <p className="text-gray-500 dark:text-gray-400">
                      No vehicles found.
                    </p>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                      Try a different search or add a new vehicle.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto transition-colors">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingVehicle ? "Edit Vehicle" : "Add New Vehicle"}
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Enter the vehicle details below.
                </p>
              </div>

              <button
                onClick={closeForm}
                className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">

              {/* Customer */}
              <div>
                <label className={labelClass}>Customer *</label>

                <select
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select Customer</option>

                  {demoCustomers.map((customer) => (
                    <option key={customer} value={customer}>
                      {customer}
                    </option>
                  ))}
                </select>
              </div>

              {/* Registration Number */}
              <div>
                <label className={labelClass}>Registration Number *</label>

                <input
                  name="registration"
                  type="text"
                  value={formData.registration}
                  onChange={handleRegistrationChange}
                  placeholder="e.g. HR29AB1234"
                  required
                  autoComplete="off"
                  className={`${inputClass} uppercase`}
                />

                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  Registration number automatically converts to uppercase.
                </p>
              </div>

              {/* Brand and Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Brand */}
                <div>
                  <label className={labelClass}>Brand *</label>

                  <input
                    name="brand"
                    list="vehicle-brands"
                    value={formData.brand}
                    onChange={handleChange}
                    placeholder="Type or select brand..."
                    required
                    autoComplete="off"
                    className={inputClass}
                  />

                  <datalist id="vehicle-brands">
                    {vehicleBrands.map((brand) => (
                      <option key={brand} value={brand} />
                    ))}
                  </datalist>
                </div>

                {/* Model */}
                <div>
                  <label className={labelClass}>Model *</label>

                  <input
                    name="model"
                    list="vehicle-models"
                    value={formData.model}
                    onChange={handleChange}
                    placeholder={
                      formData.brand
                        ? "Type or select model..."
                        : "First select a brand"
                    }
                    required
                    autoComplete="off"
                    className={inputClass}
                  />

                  <datalist id="vehicle-models">
                    {availableModels.map((model) => (
                      <option key={model} value={model} />
                    ))}
                  </datalist>

                  {formData.brand && availableModels.length > 0 && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {availableModels.length} models available for {formData.brand}
                    </p>
                  )}
                </div>
              </div>

              {/* Vehicle Type and Fuel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Vehicle Type *</label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Car">Car</option>
                    <option value="Bike">Bike</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Commercial">Commercial Vehicle</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Fuel Type *</label>

                  <select
                    name="fuel"
                    value={formData.fuel}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="CNG">CNG</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Manufacturing Year */}
              <div>
                <label className={labelClass}>Manufacturing Year *</label>

                <input
                  name="year"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="e.g. 2023"
                  required
                  className={inputClass}
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  {editingVehicle ? "Update Vehicle" : "Save Vehicle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Vehicles;
