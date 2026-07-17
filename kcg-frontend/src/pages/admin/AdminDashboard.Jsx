// src/pages/admin/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Briefcase, Users, Clock, CheckCircle } from "lucide-react";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    openOpportunities: 0,
    totalApplicants: 0,
    pendingReview: 0,
    accepted: 0,
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, appsRes] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/applications", { params: { limit: 6, sort: "-createdAt" } }),
        ]);
        setStats(statsRes.data);
        setRecentApplications(appsRes.data);
      } catch (err) {
        console.error("Failed to load admin dashboard", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const cards = [
    { label: "Open Opportunities", value: stats.openOpportunities, icon: Briefcase, color: "text-green-700 bg-green-50" },
    { label: "Total Applicants", value: stats.totalApplicants, icon: Users, color: "text-blue-600 bg-blue-50" },
    { label: "Pending Review", value: stats.pendingReview, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
    { label: "Accepted", value: stats.accepted, icon: CheckCircle, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Monitor internship postings and applications</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-5 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Recent Applications</h3>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : recentApplications.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No applications yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentApplications.map((app) => (
              <div key={app._id} className="px-6 py-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-900">{app.applicant?.name}</p>
                  <p className="text-xs text-gray-400">
                    {app.opportunity?.title} · {app.opportunity?.department}
                  </p>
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