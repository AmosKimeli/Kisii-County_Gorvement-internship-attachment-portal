// src/pages/applicant/MyApplications.jsx
import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

export default function MyApplication() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications/me");
        setApplications(res.data);
      } catch (err) {
        console.error("Failed to load applications", err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
        <p className="text-gray-500 text-sm mt-1">Track the status of all your submitted applications</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100">
        {loading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : applications.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-gray-500 text-sm">You haven't applied to any opportunities yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications.map((app) => (
              <div key={app._id} className="px-6 py-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-900">{app.opportunity?.title}</p>
                  <p className="text-xs text-gray-400">{app.opportunity?.department}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Applied on {new Date(app.createdAt).toLocaleDateString()}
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