import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Link,
  useLoaderData,
  useLocation,
  useNavigate,
} from "@remix-run/react";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { allFruits, FruitImage, type Fruit } from "~/components/Fruit";
import { Help } from "~/components/Help";
import { Icon } from "~/components/Icon";
import { Results } from "~/components/Results";
import { Row } from "~/components/Row";
import { Timer } from "~/components/Timer";
import { formatTime, parseSharedStats, shareResult, SITE_URL } from "~/score";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  const stats = data?.sharedStats;
  const title = stats
    ? "Fruit Match | Can you beat my score?"
    : "Fruit Match | Can you find the secret order?";
  const description = stats
    ? "Can you beat this score? Play Fruit Match and find the secret order of five fruits in as few guesses as possible."
    : "Find the secret order of five fruits. Each guess tells you how many are in the right spot. Use the clues to solve the puzzle, then challenge a friend.";
  const url = stats ? shareResult(stats).url : SITE_URL;
  const image = new URL(url);
  image.pathname = stats ? "/og.png" : "/fruit-match.png";
  const imageAlt = stats
    ? `Fruit Match solved in ${stats.attempts} ${
        stats.attempts === 1 ? "guess" : "guesses"
      }. Time ${formatTime(stats.time)}.`
    : "Fruit Match. Five pixel-art fruits and a mystery score. Can you find the secret order?";

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Fruit Match" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image.href },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image.href },
    { name: "twitter:image:alt", content: imageAlt },
  ];
};

export function loader({ request }: LoaderFunctionArgs) {
  const sharedStats = parseSharedStats(new URL(request.url).searchParams);
  const fruits = shuffle([...allFruits]).slice(0, 5);
  const newFruits = shuffle([...fruits]);
  return { fruits, newFruits, sharedStats };
}

function shuffle(array: Fruit[]) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function Modal({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-label={label} onCancel={onClose}>
      {children}
    </dialog>
  );
}

export default function Index() {
  const { fruits, sharedStats } = useLoaderData<typeof loader>();
  const location = useLocation();
  const [intro, setIntro] = useState(!sharedStats);
  const [help, setHelp] = useState(false);
  useEffect(() => {
    window.showWinningOrder = () => {
      console.log(fruits.join(" → "));
      return fruits;
    };
    return () => {
      delete window.showWinningOrder;
    };
  }, [fruits]);

  return (
    <main>
      {sharedStats ? (
        <Results {...sharedStats} onHelp={() => setHelp(true)} />
      ) : intro ? (
        <Help label="Play" onClose={() => setIntro(false)} />
      ) : (
        <Game key={location.key} onHelp={() => setHelp(true)} />
      )}
      {help && (
        <Modal label="How to play" onClose={() => setHelp(false)}>
          <Help
            label={sharedStats ? "Back to result" : "Back to game"}
            onClose={() => setHelp(false)}
          />
        </Modal>
      )}
    </main>
  );
}

function Game({ onHelp }: { onHelp: () => void }) {
  const { fruits, newFruits } = useLoaderData<typeof loader>();
  const navigate = useNavigate();
  const [guesses, setGuesses] = useState<{ fruits: Fruit[]; score: number }[]>(
    []
  );
  const [entry, setEntry] = useState<Fruit[]>([]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finalTime, setFinalTime] = useState<number | null>(null);
  const [modal, setModal] = useState<"restart" | "result" | null>(null);
  const history = useRef<HTMLDivElement>(null);
  const solved = finalTime !== null;
  const attempt = guesses.length + 1;

  useEffect(() => {
    const list = history.current;
    if (!list) return;
    // Column-reverse keeps new guesses at zero. Scrolling up makes scrollTop negative.
    list.scrollTop = 0;
    const updateEdges = () => {
      const above = list.scrollHeight - list.clientHeight + list.scrollTop;
      list.toggleAttribute("data-above", above > 2);
      list.toggleAttribute("data-below", list.scrollTop < -2);
    };
    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    list.addEventListener("scroll", updateEdges);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateEdges);
    };
  }, [attempt, solved]);

  function choose(fruit: Fruit) {
    if (solved || entry.includes(fruit)) return;
    const now = Date.now();
    if (startedAt === null) setStartedAt(now);
    const next = [...entry, fruit];
    if (next.length < fruits.length) {
      setEntry(next);
      return;
    }
    const score = next.filter((item, i) => item === fruits[i]).length;
    if (score === fruits.length) {
      setFinalTime(now - (startedAt ?? now));
      setModal("result");
    } else {
      setGuesses([...guesses, { fruits: next, score }]);
    }
    setEntry([]);
  }
  function restart() {
    if (!solved && startedAt !== null) setModal("restart");
    else navigate("/", { replace: true });
  }

  return (
    <div className="game">
      <header className="top">
        <h1 className="brand">
          <FruitImage fruit="apple" decorative />
          Fruit Match
        </h1>
        <button className="icon" aria-label="How to play" onClick={onHelp}>
          <Icon name="help" />
        </button>
        <button className="btn new" aria-label="New game" onClick={restart}>
          <Icon name="reset" />
          <span>
            New<span className="hidden sm:inline"> game</span>
          </span>
        </button>
      </header>
      <div className="wrap status">
        {solved ? (
          <span className="solved">
            <Icon name="check" />
            Solved in {attempt}
          </span>
        ) : (
          <span>Guess {attempt}</span>
        )}
        <Timer startedAt={startedAt} finalTime={finalTime} />
      </div>
      <div className="playfield">
        <div ref={history} className="wrap history">
          <div className="log">
            {startedAt === null && (
              <div className="ready">
                <FruitImage fruit="apple" decorative />
                <b>First guess</b>Tap a fruit below to start the timer.
              </div>
            )}
            {guesses.map((guess, i) => (
              <Row key={i} {...guess} guess={i + 1} />
            ))}
          </div>
        </div>
        <div className={solved ? "wrap last" : "wrap entry"}>
          {solved ? <Row fruits={fruits} score={5} /> : <Row fruits={entry} />}
        </div>
      </div>
      {solved ? (
        <div className="finished">
          <div className="wrap">
            <button className="btn primary" onClick={() => setModal("result")}>
              View results <Icon name="arrow" />
            </button>
          </div>
        </div>
      ) : (
        <div className="tray">
          <p className="tip">
            {guesses.length
              ? "Tap a fruit in a past guess to mark it."
              : "Your fifth tap checks the row."}
          </p>
          <div className="wrap fruit-row">
            {newFruits.map((fruit) => (
              <button
                className="key"
                key={fruit}
                disabled={entry.includes(fruit)}
                onClick={() => choose(fruit)}
              >
                <FruitImage fruit={fruit} />
              </button>
            ))}
            <button
              className="key"
              aria-label="Remove last fruit"
              disabled={!entry.length}
              onClick={() => setEntry(entry.slice(0, -1))}
            >
              <Icon name="undo" />
            </button>
          </div>
        </div>
      )}
      <div aria-live="polite" className="sr-only">
        {guesses.length > 0 &&
          `Guess ${guesses.length}. ${
            guesses[guesses.length - 1].score
          } in the right spot.`}
      </div>
      {modal === "result" && solved && (
        <Modal label="Game results" onClose={() => setModal(null)}>
          <Results
            order={fruits}
            attempts={attempt}
            time={finalTime}
            onReview={() => setModal(null)}
          />
        </Modal>
      )}
      {modal === "restart" && (
        <Modal label="New game?" onClose={() => setModal(null)}>
          <section className="page">
            <div className="prompt">
              <h2>New game?</h2>
              <p>You’ll lose your guesses and reset the timer.</p>
              <div className="actions">
                <button className="btn" onClick={() => setModal(null)}>
                  Keep playing
                </button>
                <Link className="btn primary" to="/" replace>
                  New game
                </Link>
              </div>
            </div>
          </section>
        </Modal>
      )}
    </div>
  );
}
