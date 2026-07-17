// src/pages/admin/ManageOpportunities.jsx
import { useEffect, useState } from "react";
import { Plus, X, Edit2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const emptyForm = {
  title: "",
  department: "",
  description: "",
  slotsAvailable: 1,
  deadline: "",
};

export default function ManageOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchOpportunities = async () => {
    try {
      const res = await api.get("/opportunities/manage");
      setOpportunities(res.data);
    } catch (err) {
      toast.error("Failed to load opportunities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const openCreateModal = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = (opportunity) => {
    setFormData({
      title: opportunity.title,
      department: opportunity.department,
      description: opportunity.description,
      slotsAvailable: opportunity.slotsAvailable,
      deadline: opportunity.deadline.split("T")[0],
    });
    setEditingId(opportunity._id);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingId) {
        await api.put(`/opportunities/${editingId}`, formData);
        toast.success("Opportunity updated");
      } else {
        await api.post("/opportunities", formData);
        toast.success("Opportunity posted");
      }
      setShowModal(false);
      fetchOpportunities();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save opportunity");
    } finally {
      setSaving(false);
    }
  };

  const handleClose = async (id) => {
    try {
      await api.patch(`/opportunities/${id}/close`);
      toast.success("Opportunity closed");
      fetchOpportunities();
    } catch (err) {
      toast.error("Failed to close opportunity");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this opportunity? This cannot be undone.")) return;
    try {
      await api.delete(`/opportunities/${id}`);
      toast.success("Opportunity deleted");
      fetchOpportunities();
    } catch (err) {
      toast.error("Failed to delete opportunity");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Opportunities</h1>
          <p className="text-gray-500 text-sm mt-1">Post and manage internship listings</p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-green-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-green-800 flex items-center gap-2"
        >
          <Plus size={16} />
          New Opportunity
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-gray-400">Loading...</p>
        ) : opportunities.length === 0 ? (
          <p className="p-6 text-sm text-gray-400">No opportunities posted yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Department</th>
                <th className="px-6 py-3 font-medium">Slots</th>
                <th className="px-6 py-3 font-medium">Deadline</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {opportunities.map((o) => (
                <tr key={o._id}>
                  <td className="px-6 py-4 font-medium text-gray-900">{o.title}</td>
                  <td className="px-6 py-4 text-gray-600">{o.department}</td>
                  <td className="px-6 py-4 text-gray-600">{o.slotsAvailable}</td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(o.deadline).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(o)}
                        className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded"
                      >
                        <Edit2 size={16} />
                      </button>
                      {o.status === "open" && (
                        <button
                          onClick={() => handleClose(o._id)}
                          className="text-xs text-yellow-700 hover:underline"
                        >
                          Close
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(o._id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg text-gray-900">
                {editingId ? "Edit Opportunity" : "New Opportunity"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slots</label>
                  <input
                    type="number"
                    name="slotsAvailable"
                    min={1}
                    value={formData.slotsAvailable}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-green-700 text-white py-2.5 rounded-lg font-medium hover:bg-green-800 disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update Opportunity" : "Post Opportunity"}
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}