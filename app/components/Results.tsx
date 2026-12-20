import { useEffect, useState } from "react";
import { Link } from "@remix-run/react";
import { Hero, FruitImage, type Fruit } from "./Fruit";
import { Icon } from "./Icon";
import { formatTime, shareResult, type Stats } from "~/score";

function ShareButton(stats: Stats) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const result = shareResult(stats);
  const message = `${result.text}\n${result.url}`;

  useEffect(() => {
    if (state !== "copied") return;
    const timeout = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [state]);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share(result);
        return;
      } catch (error) {
        // Dismissing the share sheet should leave the clipboard untouched.
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(message);
      setState("copied");
    } catch {
      setState("manual");
    }
  }
  return (
    <>
      <button
        className="btn"
        onClick={share}
        disabled={state === "copied"}
        aria-live="polite"
      >
        {state === "copied" ? (
          <>
            <Icon name="check" />
            Copied!
          </>
        ) : (
          <>
            <Icon name="share" />
            Share
          </>
        )}
      </button>
      {state === "manual" && (
        <label className="manual">
          Copy this challenge
          <textarea
            readOnly
            rows={5}
            value={message}
            onFocus={(event) => event.target.select()}
            onClick={(event) => event.currentTarget.select()}
          />
        </label>
      )}
    </>
  );
}

type ResultProps = Stats &
  (
    | { order: Fruit[]; onReview: () => void }
    | { order?: undefined; onHelp: () => void }
  );

export function Results(props: ResultProps) {
  const { attempts, time } = props;
  return (
    <section className={props.order ? "page result" : "page result shared"}>
      <div className="content">
        <Hero party />
        {props.order ? (
          <>
            <h1>You got it!</h1>
            <div className="lineup">
              <span className="sr-only">Winning order</span>
              {props.order.map((fruit) => (
                <FruitImage key={fruit} fruit={fruit} />
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="eyebrow">Shared result</p>
            <h1>Fruit Match</h1>
          </>
        )}
        <dl className="stats">
          <div>
            <dt>Guesses</dt>
            <dd>{attempts}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{formatTime(time)}</dd>
          </div>
        </dl>
        {props.order ? (
          <>
            <div className="actions">
              <ShareButton attempts={attempts} time={time} />
              <Link className="btn primary" to="/" replace>
                Play again
              </Link>
            </div>
            <button className="btn ghost" onClick={props.onReview}>
              <Icon name="board" />
              View board
            </button>
          </>
        ) : (
          <>
            <p className="lead">
              Can you beat this score? Find the secret order of five fruits in a
              new game.
            </p>
            <Link to="/" replace className="btn primary pixel">
              <Icon name="play" />
              Play now
            </Link>
            <button className="btn ghost" onClick={props.onHelp}>
              How to play
            </button>
          </>
        )}
      </div>
    </section>
  );
}
