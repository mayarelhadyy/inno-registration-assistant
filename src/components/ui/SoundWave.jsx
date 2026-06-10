export default function SoundWave() {
  return (
    <div className="ecu-soundwave" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <span key={index} className="ecu-soundwave__bar" />
      ))}
    </div>
  );
}
