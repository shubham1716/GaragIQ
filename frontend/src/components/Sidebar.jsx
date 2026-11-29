
import {
  LayoutDashboard,
  Users,
  CarFront,
  ClipboardList,
  Package,
  Receipt,
  Wallet,
  BarChart3,
  Settings,
  Wrench,
} from "lucide-react";

import { NavLink } from "react-router-dom";
<NavLink to="/invoices"></NavLink>
const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Customers", icon: Users, path: "/customers" },
  { name: "Vehicles", icon: CarFront, path: "/vehicles" },
  { name: "Job Cards", icon: ClipboardList, path: "/job-cards" },
  { name: "Inventory", icon: Package, path: "/inventory" },
  { name: "Invoices", icon: Receipt, path: "/invoices" },
  { name: "Expenses", icon: Wallet, path: "/expenses" },
  { name: "Reports", icon: BarChart3, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-colors duration-300">
      {/* Logo */}
      <div className="h-20 px-6 flex items-center gap-3 border-b border-gray-100 dark:border-gray-800">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
          <Wrench size={22} className="text-white" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            GaragIQ
          </h1>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Smart Garage. Simplified.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-5">
        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 px-2">
          Main Menu
        </p>

        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400"
                  }`
                }
              >
                <Icon size={19} />

                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <div className="bg-blue-50 dark:bg-blue-950 rounded-xl p-4 transition-colors">
          <p className="text-sm font-semibold text-blue-900 dark:text-blue-300">
            Garage Management
          </p>

          <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
            Manage your workshop smarter with GaragIQ.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
