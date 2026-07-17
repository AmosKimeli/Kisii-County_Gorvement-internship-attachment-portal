// src/pages/applicant/BrowseOpportunities.jsx
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import OpportunityCard from "../../components/opportunities/OpportunityCard";

import "./BrowseOpportunity.css";

export default function BrowseOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [applyingId, setApplyingId] = useState(null);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const res = await api.get("/opportunities", {
          params: { status: "open" },
        });
        setOpportunities(res.data);
      } catch (err) {
        toast.error("Failed to load opportunities");
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  // Department list is still derived from whatever's actually in the data,
  // so this stays correct even as departments get added/renamed on the backend.
  const departments = [
    "all",
    ...new Set(opportunities.map((o) => o.department)),
  ];

  const filtered = opportunities.filter((o) => {
    const matchesSearch = o.title.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === "all" || o.department === department;
    return matchesSearch && matchesDept;
  });

  const handleApply = async (opportunityId) => {
    setApplyingId(opportunityId);
    try {
      await api.post("/applications", { opportunityId });
      toast.success("Application submitted successfully");
      setOpportunities((prev) =>
        prev.map((o) =>
          o._id === opportunityId ? { ...o, hasApplied: true } : o
        )
      );
    } catch (err) {
      const message = err.response?.data?.message || "Failed to apply";
      toast.error(message);
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="browse-header">
        <h1 className="browse-header__title">Browse Opportunities</h1>
        <p className="browse-header__subtitle">
          {filtered.length} open position{filtered.length !== 1 ? "s" : ""} available
        </p>
      </div>

      <div className="browse-filters">
        <div className="browse-filters__search">
          <Search size={18} className="browse-filters__search-icon" />
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="browse-filters__search-input"
          />
        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="browse-filters__select"
        >
          {departments.map((d) => (
            <option key={d} value={d}>
              {d === "all" ? "All Departments" : d}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="browse-status">Loading opportunities...</p>
      ) : filtered.length === 0 ? (
        <div className="browse-empty">
          <p>No opportunities match your search.</p>
        </div>
      ) : (
        <div className="browse-grid">
          {filtered.map((opportunity) => (
            <OpportunityCard
              key={opportunity._id}
              opportunity={opportunity}
              applying={applyingId === opportunity._id}
              onApply={handleApply}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}