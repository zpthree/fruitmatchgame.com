import { useState, useEffect, useRef } from "react";
import { useRevalidator, useLoaderData, useNavigate } from "@remix-run/react";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { motion } from "framer-motion";
import apple from "~/images/fruit/apple.webp";
import apricot from "~/images/fruit/apricot.webp";
import banana from "~/images/fruit/banana.webp";
import blueberries from "~/images/fruit/blueberries.webp";
import cherries from "~/images/fruit/cherries.webp";
import grapes from "~/images/fruit/grapes.webp";
import lemon from "~/images/fruit/lemon.webp";
import mango from "~/images/fruit/mango.webp";
import orange from "~/images/fruit/orange.webp";
import pear from "~/images/fruit/pear.webp";
import pineapple from "~/images/fruit/pineapple.webp";
import strawberry from "~/images/fruit/strawberry.webp";
import watermelon from "~/images/fruit/watermelon.webp";
import celebrate from "~/images/celebrate.webp";

const fruitImages = {
  apple,
  apricot,
  banana,
  blueberries,
  cherries,
  grapes,
  lemon,
  mango,
  orange,
  pear,
  pineapple,
  strawberry,
  watermelon,
};

const allFruits = Object.keys(fruitImages);

const SHARE_ORIGIN = "https://fruitmatchgame.com";

function parseSharedStats(searchParams) {
  const attempts = Number(searchParams.get("attempts"));
  const time = Number(searchParams.get("time"));

  if (!Number.isInteger(attempts) || attempts < 1) return null;
  if (!Number.isInteger(time) || time < 0) return null;

  return { attempts, time };
}

function getShareUrl(attempts, time) {
  const url = new URL(SHARE_ORIGIN);
  url.searchParams.set("attempts", String(attempts));
  url.searchParams.set("time", String(time));
  return url.toString();
}

export const meta: MetaFunction = () => {
  return [
    { title: "Fruit Match" },
    {
      name: "description",
      content: "Put the fruit in the correct order to win!",
    },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const sharedStats = parseSharedStats(url.searchParams);
  const fruits = shuffle([...allFruits]).splice(0, 5);
  const newFruits = shuffle([...fruits]);

  return { fruits, newFruits, sharedStats };
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${minutes}:${seconds.toString().padStart(2, "0")}.${hundredths
    .toString()
    .padStart(2, "0")}`;
}

function AboutMessage({ className = "space-y-4 text-xl leading-relaxed" }) {
  return (
    <div className={className}>
      <p>
        The Fruit Match game was built by{" "}
        <a
          href="https://zachpatrick.com/work/fruit-match-game"
          className="underline transition-colors duration-200 decoration-blue-500 hover:text-blue-500"
          target="_blank"
          rel="noreferrer"
        >
          Zach Patrick
        </a>{" "}
        after watching this{" "}
        <a
          href="https://www.instagram.com/theklemfamily/reel/C3eBuogNdlc/"
          className="underline transition-colors duration-200 decoration-blue-500 hover:text-blue-500"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram video
        </a>
        .
      </p>
      <p>The objective of the game is to put the fruit in the correct order.</p>
      <p>
        After each attempt you will get a hint showing how many fruit you have
        correct.
      </p>
      <p>It&apos;s up to you to figure out which fruit are correct.</p>
      <p>Good luck and have fun!</p>
    </div>
  );
}

function FruitImage({ fruit }) {
  if (!fruit) return null;

  return (
    <img
      src={fruitImages[fruit]}
      alt={fruit}
      className="object-contain w-full h-full pointer-events-none"
    />
  );
}

export default function Index() {
  const { fruits, newFruits, sharedStats } = useLoaderData();
  const [attempts, setAttempts] = useState([[]]);
  const [status, setStatus] = useState(sharedStats ? "GAME_OVER" : "PLAYING");
  const [isInfoOpen, setInfoOpen] = useState(!sharedStats);
  const [startedAt, setStartedAt] = useState(null);
  const [elapsedMs, setElapsedMs] = useState(sharedStats?.time ?? 0);
  const [shareCopied, setShareCopied] = useState(false);
  const startedAtRef = useRef(null);
  const revalidator = useRevalidator();
  const navigate = useNavigate();

  useEffect(() => {
    window.showWinningOrder = () => {
      console.log(fruits.join(" → "));
      return fruits;
    };
    return () => {
      delete window.showWinningOrder;
    };
  }, [fruits]);

  useEffect(() => {
    if (startedAt == null || status !== "PLAYING") return;

    let frame;
    const tick = () => {
      setElapsedMs(Date.now() - startedAt);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [startedAt, status]);

  function reloadWindow() {
    setAttempts([[]]);
    setStatus("PLAYING");
    setStartedAt(null);
    setElapsedMs(0);
    startedAtRef.current = null;
    setShareCopied(false);
    navigate("/", { replace: true });
    revalidator.revalidate();
  }

  function getCurrentCorrect() {
    const currentAttempt = attempts.slice(-1)[0];
    const correct = fruits.filter(
      (fruit, index) => currentAttempt[index] === fruit,
    );

    return correct.length;
  }

  function getRowCorrect(index) {
    const currentAttempt = attempts[index];
    const correct = fruits.filter(
      (fruit, index) => currentAttempt[index] === fruit,
    );

    return correct.length;
  }

  function handleFruitClick(fruit) {
    if (startedAt == null) {
      const now = Date.now();
      startedAtRef.current = now;
      setStartedAt(now);
    }

    attempts.slice(-1)[0].push(fruit);
    setAttempts([...attempts]);
    const currentAttempt = attempts.slice(-1)[0];

    if (currentAttempt.length === 5) {
      if (getCurrentCorrect() === 5) {
        setElapsedMs(Date.now() - startedAtRef.current);
        return setStatus("GAME_OVER");
      }
      setAttempts([...attempts, []]);

      if (typeof window !== "undefined") {
        const fruitRows = document.querySelector(".fruit-rows");
        fruitRows?.scrollTo(0, fruitRows.scrollHeight);
      }
    }
  }

  function handleCloseClick() {
    setStatus("GAME_OVER:CLOSED");
  }

  function handleDeleteClick() {
    attempts.slice(-1)[0].pop();
    setAttempts([...attempts]);
  }

  const resultAttempts = sharedStats?.attempts ?? attempts.length;
  const resultTime = sharedStats?.time ?? elapsedMs;

  async function handleShareClick() {
    const url = getShareUrl(resultAttempts, resultTime);

    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="bg-black" style={{ height: "100dvh" }}>
      <div className="text-center">
        <div className="relative flex items-center justify-between h-20 p-4 border-b border-zinc-900">
          <p
            role="timer"
            className="relative z-10 text-xs sm:text-sm text-zinc-400 min-w-[7ch] px-3"
          >
            {formatTime(elapsedMs)}
          </p>
          <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-xl flex items-center gap-2 font-bold sm:text-2xl text-zinc-100">
            <div className="w-14 h-14">
              <FruitImage fruit="apple" />
            </div>
            Fruit Match
          </h1>
          <div className="relative z-10 flex items-center gap-3">
            <button
              type="button"
              className="h-10 px-3 py-1 transition-colors duration-200 rounded-md text-zinc-100 hover:bg-zinc-900"
              onClick={() => setInfoOpen(true)}
            >
              <span className="sr-only">Learn about Fruit Match</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                />
              </svg>
            </button>
            <button
              type="button"
              className="h-10 px-3 py-1 transition-colors duration-200 bg-blue-500 rounded-md hover:bg-blue-700 text-zinc-100"
              onClick={reloadWindow}
            >
              New <span className="sr-only lg:not-sr-only">Game</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col-reverse max-w-2xl h-[calc(100dvh-5px-20px-16px-56px-80px)] gap-4 p-4 mx-auto overflow-y-auto overscroll-contain fruit-rows lg:py-10">
          {attempts
            .map((attempt, index) => (
              <div className="grid grid-cols-6 gap-4 fruit-row" key={index}>
                <label
                  htmlFor={`attempt-${index}-col-1`}
                  className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600"
                >
                  <FruitImage fruit={attempt[0]} />
                  <input
                    id={`attempt-${index}-col-1`}
                    type="checkbox"
                    className="hidden"
                  />
                </label>
                <label
                  htmlFor={`attempt-${index}-col-2`}
                  className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600"
                >
                  <FruitImage fruit={attempt[1]} />
                  <input
                    id={`attempt-${index}-col-2`}
                    type="checkbox"
                    className="hidden"
                  />
                </label>
                <label
                  htmlFor={`attempt-${index}-col-3`}
                  className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600"
                >
                  <FruitImage fruit={attempt[2]} />
                  <input
                    id={`attempt-${index}-col-3`}
                    type="checkbox"
                    className="hidden"
                  />
                </label>
                <label
                  htmlFor={`attempt-${index}-col-4`}
                  className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600"
                >
                  <FruitImage fruit={attempt[3]} />
                  <input
                    id={`attempt-${index}-col-4`}
                    type="checkbox"
                    className="hidden"
                  />
                </label>
                <label
                  htmlFor={`attempt-${index}-col-5`}
                  className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600"
                >
                  <FruitImage fruit={attempt[4]} />
                  <input
                    id={`attempt-${index}-col-5`}
                    type="checkbox"
                    className="hidden"
                  />
                </label>
                <div className="col-span-1 aspect-square rounded-md bg-zinc-900 text-3xl sm:text-5xl font-bold text-zinc-300 flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">
                  {attempt[4] ? getRowCorrect(index) : ""}
                </div>
              </div>
            ))
            .reverse()}
        </div>
        <div className="border-t border-zinc-900">
          <div className="grid justify-center h-24 max-w-2xl grid-cols-6 gap-5 px-4 mx-auto">
            {newFruits.map((fruit, index) =>
              !attempts.slice(-1)[0].includes(fruit) ? (
                <button
                  key={index}
                  aria-label={fruit}
                  className="flex items-center justify-center col-span-1"
                  onClick={() => handleFruitClick(fruit)}
                >
                  <FruitImage fruit={fruit} />
                </button>
              ) : (
                <div
                  key={index}
                  className="flex items-center justify-center col-span-1"
                ></div>
              ),
            )}
            {status === "PLAYING" && (
              <button
                type="button"
                onClick={handleDeleteClick}
                className="flex items-center justify-center rounded-md text-zinc-400"
              >
                <span className="sr-only">Delete</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth=""
                  stroke="currentColor"
                  className="w-10 h-10"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
      {status === "GAME_OVER" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-black rounded-lg overscroll-contain"
        >
          <div className="fixed inset-0 overflow-y-auto bg-black text-white">
            <div className="flex min-h-full items-center justify-center px-6 py-10">
              <div
                className={sharedStats ? "w-full max-w-lg" : "w-full max-w-md"}
              >
                {sharedStats && (
                  <p className="mb-6 text-center text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    Results for shared game
                  </p>
                )}
                <div
                  className={
                    sharedStats
                      ? "border-2 border-blue-300 border-dashed rounded-lg px-4 py-8 sm:px-6"
                      : undefined
                  }
                >
                  <img
                    src={celebrate}
                    alt=""
                    className="object-contain w-28 h-28 mx-auto mb-8"
                  />
                  <h2 className="mb-8 text-center text-lg sm:text-xl tracking-widest text-blue-500">
                    - RESULT -
                  </h2>
                  <dl className="space-y-4 text-sm sm:text-base">
                    <div className="flex items-baseline justify-between gap-6 text-blue-200">
                      <dt>ATTEMPTS</dt>
                      <dd>{resultAttempts}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-6 text-white">
                      <dt>TIME</dt>
                      <dd>{formatTime(resultTime)}</dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
                    {!sharedStats && (
                      <button
                        type="button"
                        className="px-4 py-1 text-base font-semibold rounded-md bg-zinc-800 hover:text-white hover:bg-blue-700"
                        onClick={handleShareClick}
                      >
                        {shareCopied ? "Copied!" : "Share"}
                      </button>
                    )}
                    <button
                      type="button"
                      className="px-4 py-1 text-base text-zinc-100 bg-blue-500 rounded-md hover:bg-blue-700"
                      onClick={reloadWindow}
                    >
                      New Game
                    </button>
                    {!sharedStats && (
                      <button
                        type="button"
                        className="px-4 py-1 text-base font-semibold rounded-md bg-zinc-800 hover:text-white hover:bg-blue-700"
                        onClick={handleCloseClick}
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
                {sharedStats && (
                  <>
                    <h3 className="mt-10 mb-4 text-center text-base sm:text-lg">
                      About Fruit Match
                    </h3>
                    <AboutMessage className="space-y-4 text-sm !leading-relaxed text-center sm:text-base" />
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
      {isInfoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-black rounded-lg overscroll-contain "
        >
          <div className="fixed inset-0 flex items-center justify-center px-4 py-10 overflow-auto lg:p-20 bg-black text-white">
            <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-4">
              <p className="mb-2 text-5xl font-bold h-32 w-32">
                <FruitImage fruit="apple" />
              </p>
              <h2 className="mb-4 text-xl font-bold md:text-3xl">
                About Fruit Match
              </h2>
              <AboutMessage />
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  type="button"
                  className="px-4 py-1 text-lg font-semibold text-white bg-zinc-800 rounded-md hover:bg-blue-700"
                  onClick={() => setInfoOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
