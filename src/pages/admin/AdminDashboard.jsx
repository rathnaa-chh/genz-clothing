import { useState } from "react";
import Sidebar from "./Sidebar";
import DashboardView from "./DashboardView";
import ProductsView from "./ProductsView";
import OrdersView from "./OrdersView";
import AnalyticsView from "./AnalyticsView";

export default function AdminDashboard() {
  const [view, setView] = useState("dashboard");

  return (
    <div className="h-screen flex overflow-hidden bg-black text-white">
      <Sidebar view={view} setView={setView} />

      <main className="flex-1 overflow-auto">
        {view === "dashboard" && <DashboardView />}
        {view === "products" && <ProductsView />}
        {view === "orders" && <OrdersView />}
        {view === "analytics" && <AnalyticsView />}
      </main>
    </div>
  );
}
