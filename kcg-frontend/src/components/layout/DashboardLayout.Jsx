// src/components/layout/DashboardLayout.jsx
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

import "./DashboardLayout.css";

export default function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="layout__content">
        <Navbar />
        <main className="layout__main">{children}</main>
      </div>
    </div>
  );
}