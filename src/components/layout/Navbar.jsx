import { ECU_FACULTY_MENU, ECU_LOGO } from "../../data/faculties";

function Logo({ alt }) {
  return <img className="ecu-logo" src={ECU_LOGO} alt={alt} />;
}

export default function Navbar({ lang, setLang, tx, onGoHome }) {
  const copy = tx[lang];
  const nav = copy.nav;
  const langSwitcher = copy.langSwitcher;

  return (
    <header className="no-print">
      <div className="ecu-topbar">
        <div className="ecu-topbar__inner">
          <div>{copy.brand}</div>
          <div className="ecu-lang-switch" aria-label="Language switcher">
            {[["en", langSwitcher.en], ["ar", langSwitcher.ar]].map(([value, label]) => (
              <button key={value} type="button" aria-pressed={lang === value} onClick={() => setLang(value)}>{label}</button>
            ))}
          </div>
        </div>
      </div>
      <nav className="ecu-navbar">
        <div className="ecu-navbar__inner">
          <button type="button" className="ecu-brand" onClick={onGoHome}>
            <Logo alt={copy.brand} />
            <span className="ecu-brand__text">{copy.brand}</span>
          </button>
          <div className="ecu-nav">
            <div className="ecu-nav__item">
              <button className="ecu-nav__trigger" type="button">
                {nav.faculties}
                <i className="ti ti-chevron-down" />
              </button>
              <div className="ecu-dropdown">
                {ECU_FACULTY_MENU.map((faculty) => (
                  <button key={faculty.label} type="button" className="ecu-dropdown__item">
                    <span className="ecu-dropdown__icon"><i className={`ti ${faculty.icon}`} /></span>
                    <span>{faculty.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <button type="button" className="ecu-nav__link">{nav.admissions}</button>
            <button type="button" className="ecu-nav__link">{nav.about}</button>
            <button type="button" className="ecu-nav__link">{nav.contact}</button>
          </div>
          <button className="ecu-primary-button" type="button">{nav.apply}</button>
        </div>
      </nav>
    </header>
  );
}
