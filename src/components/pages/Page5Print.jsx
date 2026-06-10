import { useRef, useState } from "react";
import { ECU_LOGO } from "../../data/faculties";

function Logo({ alt }) {
  return <img className="ecu-logo ecu-logo--compact" src={ECU_LOGO} alt={alt} />;
}

export default function Page5Print({ lang, tx, formData, refNo, goTo }) {
  const copy = tx[lang].page5;
  const [showModal, setShowModal] = useState(false);
  const today = useRef(new Date().toLocaleDateString("en-GB")).current;
  const sections = [
    { title: copy.sections.personal, rows: [["Full Name (AR)", formData.nameAr], ["Full Name (EN)", formData.nameEn], ["National ID", formData.natId], ["Date of Birth", formData.dob], ["Gender", formData.gender], ["Governorate", formData.gov]] },
    { title: copy.sections.academic, rows: [["Certificate", formData.cert], ["Year", formData.gradYear], ["Score/Percentage", formData.score], ["School Name", formData.school]] },
    { title: copy.sections.contact, rows: [["Mobile", formData.mobile], ["Email", formData.email], ["Guardian Name", formData.guardName], ["Guardian Mobile", formData.guardMobile]] },
    { title: copy.sections.faculty, rows: [["Faculty", formData.faculty], ["Department", formData.department]] },
  ];

  const doPrint = () => {
    setShowModal(false);
    window.print();
    window.setTimeout(() => goTo(6), 500);
  };

  return (
    <div className="ecu-page-layout">
      <div className="ecu-main-column">
        <div className="ecu-float-card ecu-float-card--accent">{copy.title}</div>

        <div id="printForm" className="ecu-print">
          <div className="ecu-print__inner">
            <div className="ecu-print__header">
              <div className="ecu-print__brand">
                <Logo alt={copy.brandTitle} />
                <div>
                  <h2 className="ecu-print__heading">{copy.brandTitle}<br /><span className="ecu-print__heading-sub">{copy.brandSubtitle}</span></h2>
                </div>
              </div>
              <div className="ecu-print__meta">
                <div className="ecu-print__meta-title">{copy.formTitle}</div>
                <div>{copy.formTitleAr}</div>
              </div>
            </div>
            <div className="ecu-print__meta-row">
              <span>{copy.acadYear}</span>
              <span>{copy.refNo} <strong>{refNo}</strong></span>
              <span>{copy.date} <strong>{today}</strong></span>
            </div>
            {sections.map((section) => (
              <section key={section.title} className="ecu-print__section">
                <div className="ecu-print__section-title">{section.title}</div>
                <div className="ecu-print__rows">
                  {section.rows.map(([label, value]) => (
                    <div key={label} className="ecu-print__row">
                      <span>{label}:</span>
                      <span>{value || ""}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
            <div className="ecu-print__footer">
              <div>
                <div>{copy.sig} ___________________________</div>
                <div className="ecu-print__footer-date">{copy.sigDate} ___________</div>
              </div>
              <div className="ecu-print__stamp">{copy.stamp}</div>
            </div>
          </div>
        </div>

        <div className="ecu-action-bar no-print">
          <button type="button" className="ecu-primary-button ecu-primary-button--with-icon" onClick={() => setShowModal(true)}>
            <i className="ti ti-printer" aria-hidden="true" /> {copy.printBtn}
          </button>
          <button type="button" className="ecu-secondary-button ecu-secondary-button--with-icon" onClick={() => setShowModal(true)}>
            <i className="ti ti-download" aria-hidden="true" /> {copy.saveBtn}
          </button>
        </div>

        {showModal && (
          <div className="ecu-modal">
            <div className="ecu-modal__card">
              <i className="ti ti-printer ecu-modal__icon" aria-hidden="true" />
              <h3 className="ecu-modal__title">{copy.confirmTitle}</h3>
              <p className="ecu-modal__subtitle">{copy.confirmSub}</p>
              <div className="ecu-confirm-row ecu-confirm-row--center">
                <button type="button" className="ecu-secondary-button" onClick={() => setShowModal(false)}>{copy.cancel}</button>
                <button type="button" className="ecu-primary-button" onClick={doPrint}>{copy.yesPrint}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
