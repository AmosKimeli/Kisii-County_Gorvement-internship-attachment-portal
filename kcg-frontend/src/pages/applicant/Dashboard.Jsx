// src/pages/applicant/Dashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, FileText, Clock, CheckCircle } from "lucide-react";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";
import { useAuthStore } from "../../store/authStore";

import "./Dashboard.css";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0 });
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/applications/me");
        const applications = res.data;

        setRecentApplications(applications.slice(0, 5));
        setStats({
          total: applications.length,
          pending: applications.filter((a) =>
            ["submitted", "under_review"].includes(a.status)
          ).length,
          accepted: applications.filter((a) => a.status === "accepted").length,
        });
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { label: "Total Applications", value: stats.total, icon: FileText, tone: "slate" },
    { label: "Pending Review", value: stats.pending, icon: Clock, tone: "ochre" },
    { label: "Accepted", value: stats.accepted, icon: CheckCircle, tone: "moss" },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Hi Welcome back, {user?.name?.split(" ")[0]}</h1>
        <p className="dashboard-subtitle">Here&apos;s an overview of your applications</p>
      </div>

      {/* Stat cards */}
      <div className="stat-grid">
        {statCards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="stat-card">
            <div className={`stat-icon stat-icon--${tone}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="stat-value">{value}</p>
              <p className="stat-label">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="dashboard-cta">
        <div>
          <h3 className="dashboard-cta__title">Find your next opportunity</h3>
          <p className="dashboard-cta__subtitle">
            Browse open internships and attachments across county departments
          </p>
        </div>
        <Link to="/opportunities" className="dashboard-cta__button">
          <Briefcase size={16} />
          Browse Now
        </Link>
      </div>

      {/* Recent applications */}
      <div className="applications-panel">
        <div className="applications-panel__header">
          <h3 className="applications-panel__title">Recent Applications</h3>
          <Link to="/my-applications" className="applications-panel__link">
            View all
          </Link>
        </div>

        {loading ? (
          <p className="applications-panel__empty">Loading...</p>
        ) : recentApplications.length === 0 ? (
          <p className="applications-panel__empty">No applications yet.</p>
        ) : (
          <div className="applications-list">
            {recentApplications.map((app) => (
              <div key={app._id} className="application-row">
                <div>
                  <p className="application-row__title">{app.opportunity?.title}</p>
                  <p className="application-row__department">{app.opportunity?.department}</p>
                </div>
                <StatusBadge status={app.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}