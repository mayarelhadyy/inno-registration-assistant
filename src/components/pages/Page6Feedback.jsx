import { useEffect, useState } from "react";
import Confetti from "../ui/Confetti";

export default function Page6Feedback({ lang, tx, formData, refNo, onReset }) {
  const copy = tx[lang].page6;
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [chip, setChip] = useState(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!showConfetti) {
      return undefined;
    }
    const timer = window.setTimeout(() => setShowConfetti(false), 4000);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  const submit = () => {
    setSubmitted(true);
    setShowConfetti(true);
  };

  return (
    <div className="ecu-page-layout ecu-page-layout--centered">
      {showConfetti && <Confetti />}
      <div className="ecu-main-column ecu-main-column--centered">
        {!submitted ? (
          <div className="ecu-feedback">
            <div className="ecu-feedback__hero">
              <div className="ecu-feedback__icon"><i className="ti ti-circle-check" aria-hidden="true" /></div>
              <h2 className="ecu-feedback__title">{copy.congrats(formData.nameEn || formData.nameAr)}</h2>
              <div className="ecu-feedback__ref">
                <span>{copy.refLabel}: </span>
                <strong>{refNo}</strong>
              </div>
              <div className="ecu-feedback__faculty">{formData.faculty} {formData.department ? `— ${formData.department}` : ""}</div>
            </div>

            <div className="ecu-form ecu-feedback__card">
              <h3 className="ecu-feedback__question">{copy.howWas}</h3>
              <div className="ecu-stars" aria-label="Feedback rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button key={value} type="button" className={`ecu-star ${Math.max(hover, stars) >= value ? "is-active" : ""}`} onMouseEnter={() => setHover(value)} onMouseLeave={() => setHover(0)} onClick={() => setStars(value)}>
                    ★
                  </button>
                ))}
              </div>
              <div className="ecu-chip-row ecu-chip-row--wrap">
                {copy.chips.map((option, index) => (
                  <button key={option} type="button" className={`ecu-chip ${chip === option ? "is-selected" : ""}`} onClick={() => setChip(option)}>
                    <i className={`ti ${copy.chipIcons[index]}`} aria-hidden="true" /> {option}
                  </button>
                ))}
              </div>
              <textarea className="ecu-textarea ecu-feedback__textarea" value={comment} onChange={(event) => setComment(event.target.value)} placeholder={copy.placeholder} rows={3} />
              <button type="button" className="ecu-primary-button ecu-page-action" onClick={submit}>{copy.submit}</button>
            </div>
          </div>
        ) : (
          <div className="ecu-feedback ecu-feedback--done">
            <div className="ecu-feedback__celebration">🎉</div>
            <h2 className="ecu-feedback__done-title">{copy.thanks}</h2>
            <button type="button" className="ecu-primary-button ecu-page-action" onClick={onReset}>{copy.newReg}</button>
          </div>
        )}
      </div>
    </div>
  );
}
