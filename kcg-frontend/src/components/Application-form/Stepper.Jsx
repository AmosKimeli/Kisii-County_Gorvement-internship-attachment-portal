// src/components/application-form/Stepper.jsx
import "./Stepper.css";

export default function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper">
      {steps.map((label, i) => {
        const stepNumber = i + 1;
        const isActive = stepNumber === currentStep;
        const isComplete = stepNumber < currentStep;

        return (
          <div
            key={label}
            className={`stepper__step${isActive ? " stepper__step--active" : ""}${
              isComplete ? " stepper__step--complete" : ""
            }`}
          >
            <div className="stepper__track" />
            <div className="stepper__circle">{isComplete ? "✓" : stepNumber}</div>
            <div className="stepper__label">{label}</div>
          </div>
        );
      })}
    </div>
  );
}