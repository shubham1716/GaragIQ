import Customers from "./pages/Customers";
import Vehicles from "./pages/Vehicles";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";

function PlaceholderPage({ title }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8">
      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="mt-2 text-gray-500">
        This module is under development.
      </p>

      <div className="mt-6 bg-blue-50 text-blue-700 rounded-xl p-4">
        <p className="font-medium">
          GaragIQ {title} Module
        </p>
        <p className="text-sm mt-1">
          Features will be added in upcoming development steps.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route
             path="/customers"
            element={<Customers />} 
           />

           <Route path="/vehicles" element={<Vehicles />} />

          <Route
            path="/job-cards"
            element={<PlaceholderPage title="Job Cards" />}
          />

          <Route
            path="/inventory"
            element={<PlaceholderPage title="Inventory" />}
          />

          <Route
            path="/invoices"
            element={<PlaceholderPage title="Invoices" />}
          />

          <Route
            path="/expenses"
            element={<PlaceholderPage title="Expenses" />}
          />

          <Route
            path="/reports"
            element={<PlaceholderPage title="Reports" />}
          />

          <Route
            path="/settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
