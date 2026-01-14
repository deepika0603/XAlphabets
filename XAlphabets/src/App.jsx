import { useMemo, useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const letters = useMemo(
    () => Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)),
    []
  );
  const [output, setOutput] = useState("");

  const addLetter = (ch) => setOutput((s) => s + ch);
  const backspace = () => setOutput((s) => s.slice(0, -1));

  // Keyboard support
  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k)) {
        addLetter(k);
      } else if (k === "BACKSPACE") {
        backspace();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Alphabet Buttons</h1>
        <p className="sub">Click letters (or use your keyboard) to build text.</p>

        <div className="outputWrap">
          <div className="output">
            {output || (
              <span className="placeholder">Your text will appear here…</span>
            )}
          </div>
          <div className="controls">
            <button
              className="btn ghost"
              onClick={backspace}
              disabled={!output}
            >
              Backspace
            </button>
          </div>
        </div>

        <div className="grid" role="group" aria-label="Alphabet buttons">
          {letters.map((L) => (
            <button
              key={L}
              className="key"
              onClick={() => addLetter(L)}
              aria-label={`Insert ${L}`}
            >
              {L}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}