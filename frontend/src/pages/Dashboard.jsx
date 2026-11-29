
import {
  CarFront,
  ClipboardList,
  Wallet,
  Receipt,
  Users,
  Package,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Wrench,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";

// Sample Job Cards
const jobs = [
  {
    id: "JOB-1024",
    customer: "Rahul Sharma",
    vehicle: "Honda City",
    number: "HR 51 AB 2451",
    service: "Full Service",
    mechanic: "Amit",
    status: "In Progress",
  },
  {
    id: "JOB-1025",
    customer: "Aman Verma",
    vehicle: "Hyundai i20",
    number: "HR 29 AC 8832",
    service: "Brake Repair",
    mechanic: "Rohit",
    status: "Ready",
  },
  {
    id: "JOB-1026",
    customer: "Neha Singh",
    vehicle: "Maruti Swift",
    number: "HR 26 DE 1256",
    service: "Oil Change",
    mechanic: "Vikas",
    status: "Pending",
  },
  {
    id: "JOB-1027",
    customer: "Mohit Kumar",
    vehicle: "Royal Enfield",
    number: "HR 51 AK 9042",
    service: "Engine Check",
    mechanic: "Amit",
    status: "In Progress",
  },
];

// Recent Activities
const activities = [
  {
    title: "Invoice generated",
    detail: "INV-2026-041 · Rahul Sharma",
    time: "10 minutes ago",
    icon: Receipt,
    color: "blue",
  },
  {
    title: "Vehicle marked as ready",
    detail: "Hyundai i20 · Aman Verma",
    time: "35 minutes ago",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "New customer added",
    detail: "Mohit Kumar",
    time: "1 hour ago",
    icon: Users,
    color: "purple",
  },
  {
    title: "New job card created",
    detail: "JOB-1027 · Royal Enfield",
    time: "2 hours ago",
    icon: Wrench,
    color: "orange",
  },
];

// Job Status Badge
function StatusBadge({ status }) {
  const styles = {
    "In Progress": "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
    Ready: "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300",
    Pending: "bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  // Open Job Cards page and automatically open Create form
  const handleCreateJobCard = () => {
    navigate("/job-cards", {
      state: { openCreate: true },
    });
  };

  // Open Job Cards page
  const handleViewAllJobs = () => {
    navigate("/job-cards");
  };

  return (
    <div className="min-h-full bg-gray-50 dark:bg-gray-950 text-slate-800 dark:text-gray-200 transition-colors duration-300">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Good morning! 👋
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
            Here's what's happening in your garage today.
          </p>
        </div>

        <button
          onClick={handleCreateJobCard}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Job Card
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today's Revenue"
          value="₹24,850"
          change="+12.5%"
          icon={Wallet}
          color="text-green-600"
          bg="bg-green-100"
        />

        <StatCard
          title="Total Vehicles"
          value="128"
          change="+8.2%"
          icon={CarFront}
          color="text-blue-600"
          bg="bg-blue-100"
        />

        <StatCard
          title="Active Job Cards"
          value="18"
          change="+4.6%"
          icon={ClipboardList}
          color="text-orange-600"
          bg="bg-orange-100"
        />

        <StatCard
          title="Pending Payments"
          value="₹12,400"
          change="5 invoices"
          icon={Receipt}
          color="text-purple-600"
          bg="bg-purple-100"
        />
      </div>

      {/* Job Cards and Recent Activity */}
      <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Active Job Cards */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-900 xl:col-span-2 transition-colors duration-300">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-gray-800 p-5">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                Active Job Cards
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                Track ongoing workshop jobs
              </p>
            </div>

            <button
              onClick={handleViewAllJobs}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              View all →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50 dark:bg-gray-800 text-xs uppercase text-slate-500 dark:text-gray-400">
                <tr>
                  <th className="px-5 py-3 font-semibold">
                    Job / Customer
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Vehicle
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Service
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Mechanic
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-gray-800">
                {jobs.map((job) => (
                  <tr
                    key={job.id}
                    className="hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {job.id}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-gray-200">
                        {job.customer}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-800 dark:text-gray-200">
                        {job.vehicle}
                      </p>

                      <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
                        {job.number}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-gray-300">
                      {job.service}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-gray-300">
                      {job.mechanic}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={job.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="rounded-2xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="border-b border-slate-100 dark:border-gray-800 p-5">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Recent Activity
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">
              Latest updates from your workshop
            </p>
          </div>

          <div className="space-y-5 p-5">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              const colors = {
                blue: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400",
                green: "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400",
                purple: "bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400",
                orange: "bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400",
              };

              return (
                <div
                  key={index}
                  className="flex gap-3"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[activity.color]}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      {activity.title}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-500 dark:text-gray-400">
                      {activity.detail}
                    </p>

                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400 dark:text-gray-500">
                      <Clock size={12} />
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Quick Actions */}
      <section className="mt-7 rounded-2xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5 transition-colors duration-300">
        <h3 className="font-bold text-slate-900 dark:text-white">
          Quick Actions
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
          Common tasks to help you manage your garage.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Add Customer", icon: Users },
            { label: "Register Vehicle", icon: CarFront },
            { label: "Create Invoice", icon: Receipt },
            { label: "Add Spare Parts", icon: Package },
          ].map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.label}
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-gray-700 p-4 text-sm font-semibold text-slate-700 dark:text-gray-200 transition hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} className="text-blue-600 dark:text-blue-400" />
                  {action.label}
                </span>

                <ArrowUpRight size={17} className="text-slate-400 dark:text-gray-500" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 dark:border-gray-700 py-5 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 GaragIQ. Garage Management System.</p>
        <p>Smart Garage. Simplified.</p>
      </footer>
    </div>
  );
}

export default Dashboard;
