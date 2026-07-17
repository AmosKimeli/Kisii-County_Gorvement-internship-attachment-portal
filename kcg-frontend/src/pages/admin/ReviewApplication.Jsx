// src/pages/admin/ReviewApplications.jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

export default function ReviewApplication() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplications = async () => {
    try {
      const res = await api.get("/applications", {
        params: filter !== "all" ? { status: filter } : {},
      });
      setApplications(res.data);
    } catch (err) {
      toast.error("Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [filter]);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await api.patch(`/applications/${id}/status`, { status });
      toast.success(`Application ${status}`);
      setApplications((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status } : a))
      );
    } catch (err) {
      toast.error("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const filters = [
    { value: "all", label: "All" },
    { value: "submitted", label: "Submitted" },
    { value: "under_review", label: "Under Review" },
    { value: "shortlisted", label: "Shortlisted" },
    { value: "accepted", label: "Accepted" },
    { value: "rejected", label: "Rejected" },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Review Applications</h1>
        <p className="text-gray-500 text-sm mt-1">Evaluate and shortlist applicants</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-green-700 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No applications found.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications.map((app) => (
              <div key={app._id} className="px-6 py-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-900">{app.applicant?.name}</p>
                  <p className="text-xs text-gray-500">{app.applicant?.institution}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Applied for: {app.opportunity?.title} · {app.opportunity?.department}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <StatusBadge status={app.status} />

                  {app.status !== "accepted" && app.status !== "rejected" && (
                    <div className="flex gap-1">
                      {app.status === "submitted" && (
                        <button
                          disabled={updatingId === app._id}
                          onClick={() => updateStatus(app._id, "under_review")}
                          className="text-xs px-3 py-1.5 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 disabled:opacity-50"
                        >
                          Start Review
                        </button>
                      )}
                      {app.status === "under_review" && (
                        <button
                          disabled={updatingId === app._id}
                          onClick={() => updateStatus(app._id, "shortlisted")}
                          className="text-xs px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 disabled:opacity-50"
                        >
                          Shortlist
                        </button>
                      )}
                      {app.status === "shortlisted" && (
                        <button
                          disabled={updatingId === app._id}
                          onClick={() => updateStatus(app._id, "accepted")}
                          className="text-xs px-3 py-1.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 disabled:opacity-50"
                        >
                          Accept
                        </button>
                      )}
                      <button
                        disabled={updatingId === app._id}
                        onClick={() => updateStatus(app._id, "rejected")}
                        className="text-xs px-3 py-1.5 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}