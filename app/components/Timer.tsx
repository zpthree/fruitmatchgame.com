import { useState, useEffect } from "react";
import { Icon } from "./Icon";

export function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${minutes}:${seconds.toString().padStart(2, "0")}.${hundredths
    .toString()
    .padStart(2, "0")}`;
}

export function Timer({
  startedAt,
  finalTime,
}: {
  startedAt: number | null;
  finalTime: number | null;
}) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (startedAt === null || finalTime !== null) return;
    let frame: number;
    const tick = () => {
      setElapsed(Date.now() - startedAt);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [startedAt, finalTime]);
  return (
    <span role="timer" className="time">
      <Icon name="clock" />
      {formatTime(finalTime ?? elapsed)}
    </span>
  );
}
