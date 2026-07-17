// src/components/layout/Navbar.jsx
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div />
      <div className="navbar__right">
        <div className="navbar__user">
          <p className="navbar__name">{user?.name}</p>
          <p className="navbar__role">{user?.role}</p>
        </div>
        <button onClick={handleLogout} className="navbar__logout" title="Logout">
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}