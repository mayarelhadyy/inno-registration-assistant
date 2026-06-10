export default function ProgressBar({ step, lang, tx, goTo }) {
  const steps = tx[lang].steps;

  return (
    <div className="ecu-stepper no-print">
      <div className="ecu-stepper__inner">
        {steps.map((label, index) => {
          const checkpoint = index + 2;
          const done = step > checkpoint;
          const active = step === checkpoint;

          const handleClick = () => {
            if (done && goTo) {
              goTo(checkpoint);
            }
          };

          return (
            <div
              key={label}
              className={`ecu-stepper__item ${done ? "is-completed" : ""}`}
              onClick={handleClick}
              style={{ cursor: done ? "pointer" : "default" }}
            >
              <div className="ecu-stepper__marker-wrap">
                <div className={`ecu-stepper__marker ${done ? "is-done" : ""} ${active ? "is-active" : ""}`}>
                  {done ? "✓" : index + 1}
                </div>
                <span className={`ecu-stepper__label ${done ? "is-done" : ""} ${active ? "is-active" : ""}`}>{label}</span>
              </div>
              {index < steps.length - 1 && <div className={`ecu-stepper__line ${done ? "is-active" : ""}`} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
