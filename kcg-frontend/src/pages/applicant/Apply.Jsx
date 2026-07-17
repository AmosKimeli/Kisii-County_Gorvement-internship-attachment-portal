// src/pages/applicant/Apply.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Stepper from "../../components/application-form/Stepper";

import "./Apply.css";

const STEPS = ["Academic Background", "Files & Documents", "Confirm Details"];
const MAX_FILE_MB = 3;

const REQUIRED_DOCS = [
  { key: "recommendationLetter", label: "Recommendation letter from Institution" },
  { key: "attachmentLetter", label: "Attachment application letter" },
  { key: "nationalId", label: "Copy of National ID" },
  { key: "kcpeCertificate", label: "KCPE Certificate" },
  { key: "kcseCertificate", label: "KCSE Certificate" },
  { key: "schoolLeavingCert", label: "School leaving certificate" },
  { key: "transcripts", label: "Provisional Transcripts or Provisional Driving License" },
  { key: "resume", label: "Current resume or CV" },
];

export default function Apply() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [academic, setAcademic] = useState({
    institution: "",
    course: "",
    yearOfStudy: "",
    admissionNumber: "",
  });
  const [files, setFiles] = useState({});
  const [errors, setErrors] = useState({});

  const goNext = () => {
    if (currentStep === 2) {
      const missing = REQUIRED_DOCS.filter((d) => !files[d.key]);
      if (missing.length) {
        setErrors(Object.fromEntries(missing.map((d) => [d.key, "This document is required"])));
        toast.error("Please upload all required documents");
        return;
      }
    }
    setErrors({});
    setCurrentStep((s) => Math.min(s + 1, STEPS.length));
  };

  const goPrevious = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const handleFileChange = (key) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setErrors((prev) => ({ ...prev, [key]: "PDF files only" }));
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, [key]: `Max ${MAX_FILE_MB}MB` }));
      return;
    }
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(academic).forEach(([key, value]) => formData.append(key, value));
      Object.entries(files).forEach(([key, file]) => formData.append(key, file));

      await api.post("/applications", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Application submitted successfully");
      navigate("/my-applications");
    } catch (err) {
      const message = err.response?.data?.message || "Failed to submit application";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="apply-card">
        <h1 className="apply-card__title">
          Industrial Application Form &mdash; Kindly fill all indicated values
        </h1>

        <Stepper steps={STEPS} currentStep={currentStep} />

        {currentStep === 1 && (
          <AcademicBackgroundStep academic={academic} setAcademic={setAcademic} />
        )}
        {currentStep === 2 && (
          <FilesDocumentsStep files={files} errors={errors} onFileChange={handleFileChange} />
        )}
        {currentStep === 3 && (
          <ConfirmDetailsStep academic={academic} files={files} />
        )}

        <div className="apply-actions">
          <button
            type="button"
            className="apply-btn apply-btn--secondary"
            onClick={goPrevious}
            disabled={currentStep === 1}
          >
            &larr; Previous
          </button>

          {currentStep === STEPS.length ? (
            <button
              type="button"
              className="apply-btn apply-btn--primary"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit Application"}
            </button>
          ) : (
            <button type="button" className="apply-btn apply-btn--primary" onClick={goNext}>
              Next &rarr;
            </button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function AcademicBackgroundStep({ academic, setAcademic }) {
  const set = (key) => (e) => setAcademic((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="apply-grid">
      <div className="apply-field">
        <label>Institution Name<span className="apply-required">*</span></label>
        <input type="text" value={academic.institution} onChange={set("institution")} placeholder="" />
      </div>
      <div className="apply-field">
        <label>Course / Programme<span className="apply-required">*</span></label>
        <input type="text" value={academic.course} onChange={set("course")} placeholder="" />
      </div>
      <div className="apply-field">
        <label>Year of Study<span className="apply-required">*</span></label>
        <select value={academic.yearOfStudy} onChange={set("yearOfStudy")}>
          <option value="">Select year</option>
          <option value="1">Year 1</option>
          <option value="2">Year 2</option>
          <option value="3">Year 3</option>
          <option value="4">Year 4</option>
        </select>
      </div>
      <div className="apply-field">
        <label>Admission Number<span className="apply-required">*</span></label>
        <input type="text" value={academic.admissionNumber} onChange={set("admissionNumber")} placeholder="" />
      </div>
    </div>
  );
}

function FilesDocumentsStep({ files, errors, onFileChange }) {
  return (
    <>
      <p className="apply-notice">Allowed File Size {MAX_FILE_MB}MBs &amp; File Type is PDF</p>
      <div className="apply-grid">
        {REQUIRED_DOCS.map((doc) => (
          <div className="apply-field" key={doc.key}>
            <label>
              {doc.label}
              <span className="apply-required">*</span>
            </label>
            <div className={`apply-file${files[doc.key] ? " apply-file--filled" : ""}`}>
              <label className="apply-file__btn">
                Choose file
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={onFileChange(doc.key)}
                  style={{ display: "none" }}
                />
              </label>
              <span className="apply-file__name">
                {files[doc.key]?.name || "No file chosen"}
              </span>
            </div>
            {errors[doc.key] && <p className="apply-error">{errors[doc.key]}</p>}
          </div>
        ))}
      </div>
    </>
  );
}

function ConfirmDetailsStep({ academic, files }) {
  return (
    <div>
      <div className="apply-summary">
        <h3 className="apply-summary__heading">Academic Background</h3>
        <div className="apply-summary__row"><span>Institution</span><strong>{academic.institution || "—"}</strong></div>
        <div className="apply-summary__row"><span>Course</span><strong>{academic.course || "—"}</strong></div>
        <div className="apply-summary__row"><span>Year of Study</span><strong>{academic.yearOfStudy || "—"}</strong></div>
        <div className="apply-summary__row"><span>Admission Number</span><strong>{academic.admissionNumber || "—"}</strong></div>
      </div>
      <div className="apply-summary">
        <h3 className="apply-summary__heading">Files &amp; Documents</h3>
        {REQUIRED_DOCS.map((doc) => (
          <div className="apply-summary__row" key={doc.key}>
            <span>{doc.label}</span>
            <strong>{files[doc.key]?.name || "Not uploaded"}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}