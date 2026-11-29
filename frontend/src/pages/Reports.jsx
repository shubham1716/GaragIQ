
import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ClipboardList,
  Wallet,
  CheckCircle,
  Clock,
  CalendarDays,
  Download,
  BarChart3,
} from "lucide-react";

// Demo date helper
const getDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split("T")[0];
};

// Demo report data
const demoInvoices = [
  { id: 1, amount: 8500, status: "Paid", date: getDate(2) },
  { id: 2, amount: 12000, status: "Paid", date: getDate(5) },
  { id: 3, amount: 6500, status: "Partial", date: getDate(8) },
  { id: 4, amount: 15000, status: "Unpaid", date: getDate(12) },
  { id: 5, amount: 9500, status: "Paid", date: getDate(15) },
  { id: 6, amount: 7000, status: "Partial", date: getDate(20) },
  { id: 7, amount: 11000, status: "Paid", date: getDate(35) },
  { id: 8, amount: 5500, status: "Unpaid", date: getDate(40) },
  { id: 9, amount: 14000, status: "Paid", date: getDate(48) },
  { id: 10, amount: 8000, status: "Paid", date: getDate(65) },
  { id: 11, amount: 10500, status: "Partial", date: getDate(78) },
  { id: 12, amount: 9000, status: "Paid", date: getDate(95) },
];

const demoExpenses = [
  { id: 1, amount: 4500, category: "Parts Purchase", date: getDate(2) },
  { id: 2, amount: 1800, category: "Utilities", date: getDate(5) },
  { id: 3, amount: 12000, category: "Salary", date: getDate(8) },
  { id: 4, amount: 8000, category: "Rent", date: getDate(12) },
  { id: 5, amount: 3200, category: "Parts Purchase", date: getDate(15) },
  { id: 6, amount: 1500, category: "Transport", date: getDate(20) },
  { id: 7, amount: 10000, category: "Salary", date: getDate(35) },
  { id: 8, amount: 2500, category: "Utilities", date: getDate(40) },
  { id: 9, amount: 6000, category: "Parts Purchase", date: getDate(48) },
  { id: 10, amount: 8000, category: "Rent", date: getDate(65) },
  { id: 11, amount: 1200, category: "Transport", date: getDate(78) },
  { id: 12, amount: 9500, category: "Salary", date: getDate(95) },
];

const demoJobs = [
  { id: 1, status: "Completed", date: getDate(2) },
  { id: 2, status: "Completed", date: getDate(4) },
  { id: 3, status: "In Progress", date: getDate(5) },
  { id: 4, status: "Pending", date: getDate(8) },
  { id: 5, status: "Completed", date: getDate(10) },
  { id: 6, status: "Completed", date: getDate(15) },
  { id: 7, status: "In Progress", date: getDate(20) },
  { id: 8, status: "Completed", date: getDate(35) },
  { id: 9, status: "Pending", date: getDate(40) },
  { id: 10, status: "Completed", date: getDate(48) },
  { id: 11, status: "Completed", date: getDate(65) },
  { id: 12, status: "In Progress", date: getDate(78) },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatShort = (amount) =>
  amount >= 100000
    ? `₹${(amount / 100000).toFixed(1)}L`
    : amount >= 1000
    ? `₹${(amount / 1000).toFixed(1)}k`
    : `₹${amount}`;

const getMonthLabel = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    month: "short",
    year: "2-digit",
  });

function Reports() {
  const [period, setPeriod] = useState("This Month");

  const today = new Date();
  const todayString = getDate(0);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

  const getRange = () => {
    if (period === "Today") {
      return { start: todayString, end: todayString };
    }

    if (period === "This Month") {
      return {
        start: monthStart.toISOString().split("T")[0],
        end: todayString,
      };
    }

    if (period === "Last Month") {
      return {
        start: lastMonthStart.toISOString().split("T")[0],
        end: lastMonthEnd.toISOString().split("T")[0],
      };
    }

    return {
      start: getDate(180),
      end: todayString,
    };
  };

  const range = getRange();

  const filterByDate = (items) =>
    items.filter((item) => item.date >= range.start && item.date <= range.end);

  const invoices = filterByDate(demoInvoices);
  const expenses = filterByDate(demoExpenses);
  const jobs = filterByDate(demoJobs);

  const revenue = invoices.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const profit = revenue - totalExpense;

  const completedJobs = jobs.filter((job) => job.status === "Completed").length;
  const pendingJobs = jobs.filter((job) => job.status === "Pending").length;
  const progressJobs = jobs.filter((job) => job.status === "In Progress").length;

  const paidInvoices = invoices.filter((item) => item.status === "Paid");
  const partialInvoices = invoices.filter((item) => item.status === "Partial");
  const unpaidInvoices = invoices.filter((item) => item.status === "Unpaid");

  const paidAmount = paidInvoices.reduce((sum, item) => sum + item.amount, 0);
  const partialAmount = partialInvoices.reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const unpaidAmount = unpaidInvoices.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  // Expense categories
  const categoryTotals = expenses.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {});

  const categoryData = Object.entries(categoryTotals)
    .map(([name, amount]) => ({
      name,
      amount,
      percentage: totalExpense ? (amount / totalExpense) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  // Last 6 months graph
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - 5 + index, 1);
    const month = date.getMonth();
    const year = date.getFullYear();

    const monthInvoices = demoInvoices.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate.getMonth() === month && itemDate.getFullYear() === year;
    });

    const monthExpenses = demoExpenses.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate.getMonth() === month && itemDate.getFullYear() === year;
    });

    return {
      label: date.toLocaleDateString("en-IN", { month: "short" }),
      income: monthInvoices.reduce((sum, item) => sum + item.amount, 0),
      expense: monthExpenses.reduce((sum, item) => sum + item.amount, 0),
    };
  });

  const maxChartValue = Math.max(
    ...monthlyData.flatMap((item) => [item.income, item.expense]),
    1
  );

  const statCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(revenue),
      icon: TrendingUp,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-900/30",
      description: `${invoices.length} invoices`,
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpense),
      icon: TrendingDown,
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-100 dark:bg-red-900/30",
      description: `${expenses.length} expense records`,
    },
    {
      title: "Net Profit / Loss",
      value: formatCurrency(profit),
      icon: Wallet,
      color:
        profit >= 0
          ? "text-blue-600 dark:text-blue-400"
          : "text-red-600 dark:text-red-400",
      bg:
        profit >= 0
          ? "bg-blue-100 dark:bg-blue-900/30"
          : "bg-red-100 dark:bg-red-900/30",
      description: profit >= 0 ? "Net profit" : "Net loss",
    },
    {
      title: "Total Job Cards",
      value: jobs.length,
      icon: ClipboardList,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-100 dark:bg-purple-900/30",
      description: `${completedJobs} completed`,
    },
  ];

  const handleExport = () => {
    const rows = [
      ["GaragIQ Reports"],
      ["Period", period],
      ["Revenue", revenue],
      ["Expenses", totalExpense],
      ["Profit/Loss", profit],
      [],
      ["Expense Category", "Amount"],
      ...categoryData.map((item) => [item.name, item.amount]),
      [],
      ["Invoice ID", "Amount", "Status", "Date"],
      ...invoices.map((item) => [
        item.id,
        item.amount,
        item.status,
        item.date,
      ]),
      [],
      ["Expense ID", "Amount", "Category", "Date"],
      ...expenses.map((item) => [
        item.id,
        item.amount,
        item.category,
        item.date,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) =>
            `"${String(cell ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "GaragIQ-Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track your garage performance and business growth
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Today</option>
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 6 Months</option>
          </select>

          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {card.title}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-2">
                    {card.value}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {card.description}
                  </p>
                </div>

                <div className={`p-3 rounded-xl ${card.bg}`}>
                  <Icon size={22} className={card.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Income vs Expenses Chart */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white text-lg">
              Income vs Expenses
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Monthly financial comparison · Last 6 months
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-gray-600 dark:text-gray-300">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-gray-600 dark:text-gray-300">Expenses</span>
            </div>
          </div>
        </div>

        <div className="mt-6 h-64 flex items-end gap-3 sm:gap-5 border-b border-gray-200 dark:border-gray-700 pb-2">
          {monthlyData.map((month, index) => (
            <div
              key={`${month.label}-${index}`}
              className="flex-1 h-full flex flex-col justify-end items-center min-w-0"
            >
              <div className="w-full flex justify-center items-end gap-1 h-[85%]">
                <div
                  title={`Income: ${formatCurrency(month.income)}`}
                  className="w-1/2 max-w-8 bg-green-500 hover:bg-green-600 rounded-t-md transition-all"
                  style={{
                    height: `${Math.max(
                      (month.income / maxChartValue) * 100,
                      month.income ? 3 : 0
                    )}%`,
                  }}
                />
                <div
                  title={`Expense: ${formatCurrency(month.expense)}`}
                  className="w-1/2 max-w-8 bg-red-500 hover:bg-red-600 rounded-t-md transition-all"
                  style={{
                    height: `${Math.max(
                      (month.expense / maxChartValue) * 100,
                      month.expense ? 3 : 0
                    )}%`,
                  }}
                />
              </div>

              <span className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                {month.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Two-column reports */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Expense Breakdown */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Expense Breakdown
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Expenses by category
          </p>

          {categoryData.length === 0 ? (
            <div className="py-12 text-center text-gray-500 dark:text-gray-400">
              No expense data for this period
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {categoryData.map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between gap-2 text-sm mb-2">
                    <span className="text-gray-700 dark:text-gray-300">
                      {item.name}
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>

                  <div className="h-2.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {item.percentage.toFixed(1)}% of total expenses
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payments */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Payment Overview
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Invoice payment status
          </p>

          <div className="mt-5 space-y-4">
            {[
              {
                label: "Paid",
                amount: paidAmount,
                count: paidInvoices.length,
                color: "bg-green-500",
                text: "text-green-600 dark:text-green-400",
              },
              {
                label: "Partial",
                amount: partialAmount,
                count: partialInvoices.length,
                color: "bg-yellow-500",
                text: "text-yellow-600 dark:text-yellow-400",
              },
              {
                label: "Unpaid",
                amount: unpaidAmount,
                count: unpaidInvoices.length,
                color: "bg-red-500",
                text: "text-red-600 dark:text-red-400",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {item.count} invoices
                    </p>
                  </div>
                </div>

                <p className={`font-bold ${item.text}`}>
                  {formatCurrency(item.amount)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40">
            <div className="flex justify-between items-center">
              <span className="text-sm text-blue-700 dark:text-blue-300">
                Total Invoice Amount
              </span>
              <span className="font-bold text-blue-800 dark:text-blue-200">
                {formatCurrency(revenue)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Job Card Report */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3 className="text-blue-600 dark:text-blue-400" size={22} />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Job Cards Report
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "Completed Jobs",
              count: completedJobs,
              icon: CheckCircle,
              color: "text-green-600 dark:text-green-400",
              bg: "bg-green-50 dark:bg-green-900/20",
            },
            {
              title: "In Progress",
              count: progressJobs,
              icon: Clock,
              color: "text-blue-600 dark:text-blue-400",
              bg: "bg-blue-50 dark:bg-blue-900/20",
            },
            {
              title: "Pending Jobs",
              count: pendingJobs,
              icon: CalendarDays,
              color: "text-orange-600 dark:text-orange-400",
              bg: "bg-orange-50 dark:bg-orange-900/20",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`p-4 rounded-xl ${item.bg} border border-gray-100 dark:border-gray-700`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.title}
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                      {item.count}
                    </h3>
                  </div>
                  <Icon size={24} className={item.color} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Report footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
        <p>
          <CalendarDays size={14} className="inline mr-1" />
          Report Period: {range.start} to {range.end}
        </p>
        <p>GaragIQ Business Analytics</p>
      </div>
    </div>
  );
}

export default Reports;
