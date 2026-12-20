export type Stats = { attempts: number; time: number };

export const SITE_URL = "https://fruitmatchgame.com/";

export function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${minutes}:${seconds.toString().padStart(2, "0")}.${hundredths
    .toString()
    .padStart(2, "0")}`;
}

// Keep the score out of the visible link text. The code is public, not a secret.
export function resultCode({ attempts, time }: Stats) {
  return btoa(`${attempts}:${time}`).replace(/=+$/, "");
}

export function parseSharedStats(params: URLSearchParams): Stats | null {
  const code = params.get("r");
  if (code !== null) {
    if (!/^[a-zA-Z0-9]{4,44}$/.test(code)) return null;
    try {
      const pair = atob(code);
      if (!/^\d+:\d+$/.test(pair)) return null;
      const [attempts, time] = pair.split(":").map(Number);
      const stats = validStats(attempts, time);
      return stats && resultCode(stats) === code ? stats : null;
    } catch {
      return null;
    }
  }

  // Original shared links used separate query parameters.
  if (!params.get("time")?.trim()) return null;
  return validStats(Number(params.get("attempts")), Number(params.get("time")));
}

function validStats(attempts: number, time: number): Stats | null {
  if (!Number.isSafeInteger(attempts) || attempts < 1) return null;
  if (!Number.isSafeInteger(time) || time < 0) return null;
  return { attempts, time };
}

export function shareResult(stats: Stats) {
  return {
    title: "Fruit Match",
    text: "Can you find the secret order and beat my score?",
    url: new URL(`?r=${resultCode(stats)}`, SITE_URL).href,
  };
}
