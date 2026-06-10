import { useEffect, useState } from "react";

export default function TypewriterText({ texts, speed = 60 }) {
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (phase >= texts.length) {
      return undefined;
    }

    const current = texts[phase];
    if (index < current.length) {
      const timer = window.setTimeout(() => {
        setDisplay((value) => value + current[index]);
        setIndex((value) => value + 1);
      }, speed);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setDisplay((value) => value + "\n");
      setPhase((value) => value + 1);
      setIndex(0);
    }, 380);
    return () => window.clearTimeout(timer);
  }, [index, phase, speed, texts]);

  return <span className="ecu-typewriter">{display}</span>;
}
