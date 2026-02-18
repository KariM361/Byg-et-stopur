import { useState, useEffect } from "react";
import style from './stopWatch.module.scss';

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0); // tid i sekunder
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: number;

    if (isRunning) {
      // kører hvert sekund
      interval = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // cleanup når component unmounts eller stop
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  // formatere sekunder til mm:ss
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div className={style.stopwatch}>
      <h2>Stopur</h2>
      <div className={style.time}>
        {minutes.toString().padStart(2, "0")}:
        {secs.toString().padStart(2, "0")}
      </div>

      <div className={style.buttons}>
        {!isRunning && <button onClick={handleStart}>Start</button>}
        {isRunning && <button onClick={handleStop}>Stop</button>}
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}