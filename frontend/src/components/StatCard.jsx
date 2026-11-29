
function StatCard({ title, value, change, icon: Icon, color, bg }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-200">
      <div className="flex items-center justify-between">
        
        {/* Card Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
          <Icon size={22} className={color} />
        </div>

        {/* Change */}
        <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950 px-2 py-1 rounded-full">
          {change}
        </span>
      </div>

      {/* Card Details */}
      <div className="mt-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {title}
        </p>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
          {value}
        </h3>
      </div>
    </div>
  );
}

export default StatCard;
