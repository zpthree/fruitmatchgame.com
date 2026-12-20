import { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { formatTime } from "~/score";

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
