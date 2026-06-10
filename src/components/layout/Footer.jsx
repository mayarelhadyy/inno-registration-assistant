import { ECU_LOGO } from "../../data/faculties";

function Logo({ alt }) {
  return <img className="ecu-logo ecu-logo--compact" src={ECU_LOGO} alt={alt} />;
}

export default function Footer({ lang, tx }) {
  const footer = tx[lang].footer;
  const columns = [
    { title: footer.about, items: footer.columns.about },
    { title: footer.faculties, items: footer.columns.faculties },
    { title: footer.services, items: footer.columns.services },
    { title: footer.links, items: footer.columns.links },
  ];

  return (
    <footer className="ecu-footer no-print">
      <div className="ecu-footer__container">
        <div className="ecu-footer__inner">
          <div>
            <Logo alt={tx[lang].brand} />
            <p className="ecu-footer__address">{footer.address}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <div className="ecu-footer__links">
                {column.items.map((item) => (
                  <button key={item} type="button" className="ecu-footer__link">{item}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="ecu-footer__bottom">
          <div className="ecu-footer__social">
            <a href="https://www.facebook.com/ecu.edu.eg/" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="ti ti-brand-facebook" aria-hidden="true" /></a>
            <a href="https://www.instagram.com/egyptianchineseuniversity/" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="ti ti-brand-instagram" aria-hidden="true" /></a>
            <a href="https://www.youtube.com/channel/UCIEQyuhcWW41yFGpf3qY7mw" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="ti ti-brand-youtube" aria-hidden="true" /></a>
          </div>
          <div>{tx[lang].footer.copyright}</div>
        </div>
      </div>
    </footer>
  );
}
