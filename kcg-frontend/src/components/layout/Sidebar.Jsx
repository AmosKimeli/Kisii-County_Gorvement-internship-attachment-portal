// src/components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  FilePlus,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";

import "./Sidebar.css";

const applicantLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/opportunities", label: "Browse Opportunities", icon: Briefcase },
  { to: "/apply", label: "Apply Here", icon: FilePlus },
  { to: "/my-applications", label: "My Applications", icon: FileText },
];

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/opportunities", label: "Manage Opportunities", icon: Briefcase },
  { to: "/admin/applications", label: "Review Applications", icon: FileText },
];

const superAdminExtra = [
  { to: "/admin/users", label: "Manage Users", icon: Users },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

// Turns "Amos Kimeli" into "AK" for the carved medallion when there's no photo.
function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Sidebar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  let links = applicantLinks;
  if (user?.role === "officer" || user?.role === "admin") {
    links = adminLinks;
  }
  if (user?.role === "super_admin") {
    links = [...adminLinks, ...superAdminExtra];
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__identity">
        <div className="sidebar__avatar">
          {user?.photoUrl ? (
            <img src={user.photoUrl} alt={user.name} />
          ) : (
            <span>{getInitials(user?.name) || "?"}</span>
          )}
        </div>

        <h2 className="sidebar__name">{user?.name || "Applicant"}</h2>
        <p className="sidebar__role">{user?.role || "applicant"}</p>

        {/* Swap for whatever unique reference number your User model uses
            (applicationId, admissionNumber, _id, etc.) */}
        <span className="sidebar__id">
          {user?.applicationId || user?._id?.slice(-8).toUpperCase() || "—"}
        </span>
      </div>

      <nav className="sidebar__nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `sidebar__link${isActive ? " sidebar__link--active" : ""}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}

        <button type="button" className="sidebar__link sidebar__link--end" onClick={logout}>
          <LogOut size={18} />
          End Session
        </button>
      </nav>
    </aside>
  );
}