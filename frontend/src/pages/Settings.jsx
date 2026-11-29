
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  User,
  Phone,
  Mail,
  MapPin,
  Receipt,
  Percent,
  Save,
  RotateCcw,
  CheckCircle,
  CreditCard,
} from "lucide-react";

const defaultSettings = {
  garageName: "GaragIQ Workshop",
  ownerName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "Haryana",
  pincode: "",
  gstNumber: "",
  gstRate: "18",
  invoicePrefix: "INV",
  invoiceNotes: "Thank you for choosing our garage!",
  enableGST: false,
  paymentCash: true,
  paymentUPI: true,
  paymentCard: true,
  paymentBank: true,
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("garagiq-settings");

      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSavedMessage(false);
  };

  const handleSave = () => {
    localStorage.setItem("garagiq-settings", JSON.stringify(settings));
    setSavedMessage(true);

    setTimeout(() => {
      setSavedMessage(false);
    }, 3000);
  };

  const handleReset = () => {
    if (window.confirm("Reset all settings to default values?")) {
      setSettings(defaultSettings);
      localStorage.removeItem("garagiq-settings");
      setSavedMessage(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelClass =
    "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5";

  const sectionClass =
    "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm";

  const SectionHeader = ({ icon: Icon, title, description }) => (
    <div className="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
      <div className="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-900/40">
        <Icon size={20} className="text-blue-600 dark:text-blue-400" />
      </div>

      <div>
        <h2 className="font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {description}
        </p>
      </div>
    </div>
  );

  const Toggle = ({ name, label, description }) => (
    <label className="flex items-center justify-between gap-4 cursor-pointer">
      <div>
        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {label}
        </p>
        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}
      </div>

      <input
        type="checkbox"
        name={name}
        checked={settings[name]}
        onChange={handleChange}
        className="sr-only peer"
      />

      <div className="relative w-11 h-6 shrink-0 rounded-full bg-gray-300 dark:bg-gray-600 peer-checked:bg-blue-600 transition after:content-[''] after:absolute after:top-1 after:left-1 after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-transform peer-checked:after:translate-x-5" />
    </label>
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon
              size={25}
              className="text-blue-600 dark:text-blue-400"
            />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Settings
            </h1>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your garage information and application preferences
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <RotateCcw size={17} />
            Reset
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            <Save size={17} />
            Save Settings
          </button>
        </div>
      </div>

      {/* Save Message */}
      {savedMessage && (
        <div className="flex items-center gap-2 p-3 rounded-lg border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800 text-green-700 dark:text-green-400">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">
            Settings saved successfully!
          </span>
        </div>
      )}

      {/* Garage Information */}
      <div className={`${sectionClass} p-5 sm:p-6 space-y-5`}>
        <SectionHeader
          icon={Building2}
          title="Garage Information"
          description="Basic details about your workshop"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          <div>
            <label className={labelClass}>Garage Name</label>
            <input
              name="garageName"
              value={settings.garageName}
              onChange={handleChange}
              placeholder="Enter garage name"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Owner Name</label>
            <div className="relative">
              <User
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="ownerName"
                value={settings.ownerName}
                onChange={handleChange}
                placeholder="Enter owner name"
                className={`${inputClass} pl-10`}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Phone Number</label>
            <div className="relative">
              <Phone
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="phone"
                type="tel"
                value={settings.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={`${inputClass} pl-10`}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email Address</label>
            <div className="relative">
              <Mail
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                name="email"
                type="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className={`${inputClass} pl-10`}
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Garage Address</label>
            <div className="relative">
              <MapPin
                size={17}
                className="absolute left-3 top-3 text-gray-400"
              />
              <textarea
                name="address"
                value={settings.address}
                onChange={handleChange}
                rows="2"
                placeholder="Enter complete garage address"
                className={`${inputClass} pl-10 resize-none`}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>City</label>
            <input
              name="city"
              value={settings.city}
              onChange={handleChange}
              placeholder="Enter city"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>State</label>
            <input
              name="state"
              value={settings.state}
              onChange={handleChange}
              placeholder="Enter state"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>PIN Code</label>
            <input
              name="pincode"
              value={settings.pincode}
              onChange={handleChange}
              maxLength="6"
              placeholder="Enter PIN code"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Invoice Settings */}
      <div className={`${sectionClass} p-5 sm:p-6 space-y-5`}>
        <SectionHeader
          icon={Receipt}
          title="Invoice Settings"
          description="Customize how invoices are generated"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          <div>
            <label className={labelClass}>Invoice Prefix</label>
            <input
              name="invoicePrefix"
              value={settings.invoicePrefix}
              onChange={handleChange}
              placeholder="INV"
              className={inputClass}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Example: INV-1001, INV-1002
            </p>
          </div>

          <div>
            <label className={labelClass}>Invoice Notes</label>
            <input
              name="invoiceNotes"
              value={settings.invoiceNotes}
              onChange={handleChange}
              placeholder="Notes printed on invoice"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* GST Settings */}
      <div className={`${sectionClass} p-5 sm:p-6 space-y-5`}>
        <SectionHeader
          icon={Percent}
          title="Tax & GST Settings"
          description="Configure GST for your garage invoices"
        />

        <div className="space-y-5 pt-1">
          <Toggle
            name="enableGST"
            label="Enable GST"
            description="Apply GST calculation on invoices"
          />

          {settings.enableGST && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-gray-200 dark:border-gray-700 pt-5">
              <div>
                <label className={labelClass}>GST Number (GSTIN)</label>
                <input
                  name="gstNumber"
                  value={settings.gstNumber}
                  onChange={handleChange}
                  placeholder="Enter GSTIN"
                  maxLength="15"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>GST Rate (%)</label>
                <select
                  name="gstRate"
                  value={settings.gstRate}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="0">0%</option>
                  <option value="5">5%</option>
                  <option value="12">12%</option>
                  <option value="18">18%</option>
                  <option value="28">28%</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Settings */}
      <div className={`${sectionClass} p-5 sm:p-6 space-y-5`}>
        <SectionHeader
          icon={CreditCard}
          title="Payment Preferences"
          description="Select the payment methods accepted by your garage"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
          <Toggle
            name="paymentCash"
            label="Cash"
            description="Accept cash payments"
          />

          <Toggle
            name="paymentUPI"
            label="UPI"
            description="Accept UPI payments"
          />

          <Toggle
            name="paymentCard"
            label="Card"
            description="Accept debit or credit cards"
          />

          <Toggle
            name="paymentBank"
            label="Bank Transfer"
            description="Accept bank payments"
          />
        </div>
      </div>

      {/* Bottom Save Button */}
      <div className="flex flex-col sm:flex-row justify-end gap-3">
        <button
          onClick={handleReset}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          <RotateCcw size={17} />
          Reset Settings
        </button>

        <button
          onClick={handleSave}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
        >
          <Save size={17} />
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
