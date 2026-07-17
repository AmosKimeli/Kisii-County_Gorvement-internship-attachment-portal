// src/pages/public/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuthStore } from "../../store/authStore";

import "./Register.css";

export default function Register() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    institution: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...payload } = formData;
      const res = await api.post("/auth/register", {
        ...payload,
        role: "applicant", // default role for public registration
      });

      const { user, token } = res.data;
      login(user, token);
      toast.success("Account created successfully");
      navigate("/dashboard");
    } catch (err) {
      const message = err.response?.data?.message || "Registration failed. Try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-card__header">
          <span className="register-eyebrow">Kisii County &middot; Attachment Portal</span>
          <h1 className="register-title">Create an Account</h1>
          <p className="register-subtitle">
            Apply for internship &amp; attachment opportunities
          </p>
          <div className="register-divider" aria-hidden="true" />
        </div>

        <form onSubmit={handleSubmit} className="register-form" noValidate>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-input"
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
              placeholder=""
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="form-input"
              autoComplete="tel"
            />
          </div>

          <div className="form-group">
            <label htmlFor="institution" className="form-label">Institution</label>
            <input
              id="institution"
              type="text"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              required
              className="form-input"
              autoComplete="organization"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Enter password"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="form-input"
              placeholder=""
              autoComplete="new-password"
            />
          </div>

          <button type="submit" disabled={loading} className="register-submit">
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>

        <p className="register-footer">
          Already have an account?{" "}
          <Link to="/login" className="register-footer__link">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}