
export default function Page4Review({ lang, tx, formData, goTo }) {
  const copy = tx[lang].page4;
  const labels = tx[lang].page2.labels;
  const sections = [
    { title: copy.sections[0], fields: [["nameAr", labels.nameAr], ["nameEn", labels.nameEn], ["natId", labels.natId], ["dob", labels.dob], ["gender", labels.gender], ["gov", labels.gov]], goto: 2 },
    { title: copy.sections[1], fields: [["cert", labels.cert], ["gradYear", labels.gradYear], ["score", labels.score], ["school", labels.school]], goto: 2 },
    { title: copy.sections[2], fields: [["mobile", labels.mobile], ["email", labels.email], ["guardName", labels.guardName], ["guardMobile", labels.guardMobile]], goto: 2 },
    { title: copy.sections[3], fields: [["faculty", copy.facultyLabel], ["department", copy.departmentLabel], ["matchPct", copy.matchLabel]], goto: 3 },
  ];

  return (
    <div className="ecu-page-layout">
      <div className="ecu-main-column">
        <div className="ecu-float-card ecu-float-card--accent">{copy.title(formData.nameEn || formData.nameAr)}</div>

        {sections.map((section) => (
          <section key={section.title} className="ecu-review-card">
            <header className="ecu-review-card__header">
              <span>{section.title}</span>
              <button type="button" className="ecu-review-card__edit" onClick={() => goTo(section.goto)}>{copy.edit}</button>
            </header>
            <div className="ecu-review-card__body">
              {section.fields.map(([key, label]) => (
                <div key={key} className="ecu-review-card__field">
                  <div className="ecu-review-card__label">{label}</div>
                  <div className="ecu-review-card__value">{formData[key] || "—"}{key === "matchPct" && formData[key] ? "%" : ""}</div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="ecu-warning">
          <i className="ti ti-alert-triangle" aria-hidden="true" />
          <span>{copy.warning}</span>
        </div>

        <div className="ecu-confirm-row ecu-confirm-row--space">
          <button type="button" className="ecu-secondary-button" onClick={() => goTo(3)}>{copy.back}</button>
          <button type="button" className="ecu-primary-button" onClick={() => goTo(5)}>{copy.confirm}</button>
        </div>
      </div>
    </div>
  );
}
