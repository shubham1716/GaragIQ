
import { Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      
      {/* Left Side */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Garage Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-64 pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500"
          />
        </div>

        {/* Notification */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
          <Bell size={20} />

          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold">
            G
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Garage Admin
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-gray-400" />
        </div>

      </div>
    </header>
  );
}

export default Navbar;
