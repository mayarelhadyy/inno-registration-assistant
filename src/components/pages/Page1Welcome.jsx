import VoicePanel from "../layout/VoicePanel";
import TypewriterText from "../ui/TypewriterText";

export default function Page1Welcome({ lang, tx, goTo }) {
  const copy = tx[lang].page1;

  return (
    <section className="ecu-hero">
      <div className="ecu-hero__grid">
        <div>
          <div className="ecu-hero__eyebrow">
            <i className="ti ti-building-community" aria-hidden="true" />
            <strong>{tx[lang].brand}</strong>
          </div>
          <h1 className="ecu-hero__title"><TypewriterText texts={copy.greeting} speed={45} /></h1>
          <p className="ecu-hero__subtitle">{copy.subtitle}</p>
          <div className="ecu-hero-card-grid">
            {copy.features.map((feature) => (
              <div key={feature.title} className="ecu-mini-card">
                <div className="ecu-mini-card__icon"><i className={`ti ${feature.icon}`} aria-hidden="true" /></div>
                <div className="ecu-mini-card__title">{feature.title}</div>
                <div className="ecu-mini-card__desc">{feature.desc}</div>
              </div>
            ))}
          </div>
          <div className="ecu-hero__actions">
            <button className="ecu-primary-button ecu-primary-button--hero" type="button" onClick={() => goTo(2)}>{copy.cta}</button>
            <button className="ecu-secondary-button ecu-secondary-button--hero" type="button" onClick={() => goTo(2)}>{copy.manual}</button>
          </div>
        </div>
        <div className="ecu-hero__layout">
          <VoicePanel msg={copy.innoMsg} lang={lang} tx={tx} />
        </div>
      </div>
      <div className="ecu-stats">
        <div className="ecu-stats__bar">
          {copy.stats.map((item) => (
            <div key={item.label} className="ecu-stats__item">
              <div className="ecu-stats__value">{item.value}</div>
              <div className="ecu-stats__label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
