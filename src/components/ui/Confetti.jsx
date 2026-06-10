export default function Confetti() {
  return (
    <div className="ecu-confetti" aria-hidden="true">
      {Array.from({ length: 48 }).map((_, index) => (
        <span key={index} className="ecu-confetti__piece" />
      ))}
    </div>
  );
}
