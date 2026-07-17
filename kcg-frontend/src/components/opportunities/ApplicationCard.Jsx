// src/components/applications/ApplicationCard.jsx
import { Link } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";

import "./ApplicationCard.css";

export default function ApplicationCard({ application }) {
  const { opportunity, status, createdAt, _id } = application;

  return (
    <div className="application-card">
      <div className="application-card__header">
        <div>
          <h3 className="application-card__title">{opportunity?.title}</h3>
          <p className="application-card__department">{opportunity?.department}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="application-card__footer">
        <span className="application-card__date">
          Applied {new Date(createdAt).toLocaleDateString()}
        </span>
        <Link to={`/my-applications/${_id}`} className="application-card__link">
          View details
        </Link>
      </div>
    </div>
  );
}