import SoundWave from "../ui/SoundWave";

export default function VoicePanel({ lang, tx, msg }) {
  const voice = tx[lang].voice;

  return (
    <aside className="ecu-float-card ecu-voice-panel">
      <div className="ecu-float-card__header">
        <div className="ecu-avatar"><i className="ti ti-robot" aria-hidden="true" /></div>
        <div>
          <div className="ecu-float-card__title">{voice.title}</div>
          <div className="ecu-float-card__subtitle">{voice.subtitle}</div>
        </div>
      </div>
      <div className="ecu-voice-panel__wave"><SoundWave /></div>
      <div className="ecu-chat ecu-voice-panel__chat">
        <div className="ecu-chat__bubble ecu-chat__bubble--inno">{msg}</div>
      </div>
      <div className="ecu-input-row ecu-voice-panel__input-row">
        <input className="ecu-field" defaultValue="" placeholder={voice.placeholder} />
        <button className="ecu-primary-button ecu-icon-button" type="button" aria-label={voice.title}>
          <i className="ti ti-microphone" aria-hidden="true" />
        </button>
      </div>
      <div className="ecu-voice-panel__hint">{voice.hint}</div>
    </aside>
  );
}
