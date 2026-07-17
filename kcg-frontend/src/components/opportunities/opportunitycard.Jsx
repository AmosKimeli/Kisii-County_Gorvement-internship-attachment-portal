// src/components/opportunities/OpportunityCard.jsx
import "./opportunitycard.css";

export default function OpportunityCard({ opportunity, applying, onApply }) {
  const lowSlots = opportunity.slotsAvailable <= 2;

  return (
    <div className="opportunity-card">
      <div className="opportunity-card__header">
        <div>
          <h3 className="opportunity-card__title">{opportunity.title}</h3>
          <p className="opportunity-card__department">{opportunity.department}</p>
        </div>
        <span className={`opportunity-card__slots${lowSlots ? " opportunity-card__slots--low" : ""}`}>
          {opportunity.slotsAvailable} slot{opportunity.slotsAvailable !== 1 ? "s" : ""}
        </span>
      </div>

      <p className="opportunity-card__description">{opportunity.description}</p>

      <div className="opportunity-card__footer">
        <span className="opportunity-card__deadline">
          Deadline: {new Date(opportunity.deadline).toLocaleDateString()}
        </span>

        <button
          onClick={() => onApply(opportunity._id)}
          disabled={applying || opportunity.hasApplied}
          className={`opportunity-card__apply${
            opportunity.hasApplied ? " opportunity-card__apply--done" : ""
          }`}
        >
          {opportunity.hasApplied ? "Applied" : applying ? "Applying…" : "Apply"}
        </button>
      </div>
    </div>
  );
}