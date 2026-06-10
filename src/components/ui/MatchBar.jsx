export default function MatchBar({ pct }) {
  return (
    <div className="ecu-matchbar" aria-label={`Match ${pct}%`}>
      <progress className="ecu-matchbar__progress" value={pct} max="100" />
    </div>
  );
}
