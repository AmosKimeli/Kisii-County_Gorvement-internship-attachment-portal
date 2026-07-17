// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";

import ApplicantDashboard from "./pages/applicant/Dashboard";
import BrowseOpportunities from "./pages/applicant/BrowseOpportunities";
import MyApplication from "./pages/applicant/MyApplication";
import Apply from "./pages/applicant/Apply";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageOpportunities from "./pages/admin/ManageOpportunities";
import ReviewApplication from "./pages/admin/ReviewApplication";

import ProtectedRoute from "./components/common/ProtectedRoute";
import Stepper from "./components/application-form/Stepper";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["applicant"]}>
              <ApplicantDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/opportunities"
          element={
            <ProtectedRoute allowedRoles={["applicant"]}>
              <BrowseOpportunities />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRoles={["applicant"]}>
              <MyApplication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/apply"
          element={
            <ProtectedRoute allowedRoles={["applicant"]}>
              <Apply />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["officer", "admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/opportunities"
          element={
            <ProtectedRoute allowedRoles={["officer", "admin"]}>
              <ManageOpportunities />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/applications"
          element={
            <ProtectedRoute allowedRoles={["officer", "admin"]}>
              <ReviewApplication />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;