import React, { useState, useRef } from "react";

export default function PomodoroTimer({ onSessionComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60); // 25 min
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // Formatea segundos a MM:SS
  function formatTime(s) {
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function start() {
    if (running) return;
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setSecondsLeft((sec) => {
        if (sec <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          // --- Llama a la función al terminar ---
          if (onSessionComplete) {
            onSessionComplete({
              // Pasa aquí los datos que quieras guardar
              inicio: new Date(Date.now() - 25 * 60 * 1000).toISOString(), // hace 25 min
              fin: new Date().toISOString(),
              ciclos_pomodoro: 1,
              duracion: 25,
            });
          }
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
  }

  function pause() {
    clearInterval(intervalRef.current);
    setRunning(false);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setRunning(false);
    setSecondsLeft(25 * 60);
  }

  return (
    <div style={{
      background: "#f5f9ff",
      borderRadius: 18,
      boxShadow: "0 2px 12px #2563eb22",
      maxWidth: 320,
      margin: "auto",
      padding: "1.3em 1.7em",
      textAlign: "center"
    }}>
      <div style={{ fontSize: "2.4em", fontWeight: 900, color: "#2563eb", marginBottom: 10 }}>
        {formatTime(secondsLeft)}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "1.2em" }}>
        <button onClick={start} disabled={running} style={btnStyle}>Iniciar</button>
        <button onClick={pause} disabled={!running} style={btnStyle}>Pausar</button>
        <button onClick={reset} style={btnStyle}>Resetear</button>
      </div>
      <div style={{ marginTop: 10, color: "#666" }}>
        Técnica Pomodoro - 25 minutos de enfoque, luego descansa.
      </div>
    </div>
  );
}

const btnStyle = {
  background: "#2563eb", color: "#fff", border: "none",
  borderRadius: 8, padding: "0.4em 1.2em", fontWeight: 700, cursor: "pointer"
};
