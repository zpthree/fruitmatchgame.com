import { useState } from 'react';
import { useRevalidator , useLoaderData } from "@remix-run/react";
import type { MetaFunction } from "@remix-run/node";
import { motion } from "framer-motion";

export const meta: MetaFunction = () => {
  return [
    { title: "Fruit Match" },
    { name: "description", content: "Put the fruit in the correct order to win!" },
  ];
};

export async function loader() {
  const allFruits = ['🍎', '🍌', '🍉', '🍓', '🍒', '🍍', '🥭', '🥝', '🍑', '🫐', '🍊', '🍇', '🍈', '🍋', '🍏', '🍐'];
  const fruits = shuffle([...allFruits]).splice(0, 5);
  const newFruits = shuffle([...fruits]);

  return { fruits, newFruits };
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}


export default function Index() {
  const [attempts, setAttempts] = useState([[]]);
  const [status, setStatus] = useState('GAME_OVER');
  const [isInfoOpen, setInfoOpen] = useState(true);
  const { fruits, newFruits } = useLoaderData();
  const revalidator = useRevalidator();

  function reloadWindow() {
    setAttempts([[]]);
    setStatus('PLAYING');
    revalidator.revalidate();
  }

  function getCurrentCorrect() {
    const currentAttempt = attempts.slice(-1)[0];
    const correct = fruits.filter((fruit, index) => currentAttempt[index] === fruit);

    return correct.length;
  }

  function getRowCorrect(index) {
    const currentAttempt = attempts[index];
    const correct = fruits.filter((fruit, index) => currentAttempt[index] === fruit);

    return correct.length;
  }

  function handleFruitClick(e) {
    attempts.slice(-1)[0].push(e.target.textContent);
    setAttempts([...attempts]);
    const currentAttempt = attempts.slice(-1)[0];

    if (currentAttempt.length === 5) {
      if (getCurrentCorrect() ===  5) {
        return setStatus('GAME_OVER');
      }
      setAttempts([...attempts, []]);

      if (typeof window !== 'undefined') {
        const fruitRows = document.querySelector(".fruit-rows")
        fruitRows?.scrollTo(0, fruitRows.scrollHeight);
      }

    }
  }

  function handleCloseClick() {
    setStatus('GAME_OVER:CLOSED');
  }

  function handleDeleteClick() {
    attempts.slice(-1)[0].pop();
    setAttempts([...attempts]);
  }

  return (
    <div className="dark:bg-black" style={{ height: '100dvh' }}>
      <div className="text-center">
        <div className="relative flex items-center justify-between h-20 p-4 border-b border-zinc-100 dark:border-zinc-900">
          <button type="button" className="h-10 px-3 py-1 transition-colors duration-200 rounded-md dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-900" onClick={() => setInfoOpen(true)}>
            <span className="sr-only">Learn about Fruit Match</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
            </svg>
          </button>
          <h1 className="text-xl font-bold sm:text-2xl lg:text-4xl dark:text-zinc-100">🍎 Fruit Match</h1>
          <button type="button" className="h-10 px-3 py-1 transition-colors duration-200 bg-blue-500 rounded-md hover:bg-blue-700 text-zinc-100" onClick={reloadWindow}>
            New <span className="sr-only lg:not-sr-only">Game</span>
          </button>
        </div>
        <div className="flex flex-col-reverse max-w-2xl h-[calc(100dvh-5px-20px-16px-56px-80px)] gap-4 p-4 mx-auto overflow-y-auto overscroll-contain fruit-rows lg:py-10">
        {attempts.map((attempt, index) => (
          <div className="grid grid-cols-6 gap-4 fruit-row" key={index}>
            <label htmlFor={`attempt-${index}-col-1`} className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[0]}<input id={`attempt-${index}-col-1`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-2`} className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[1]}<input id={`attempt-${index}-col-2`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-3`} className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[2]}<input id={`attempt-${index}-col-3`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-4`} className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[3]}<input id={`attempt-${index}-col-4`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-5`} className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[4]}<input id={`attempt-${index}-col-5`} type="checkbox" className="hidden" /></label>
            <div className="col-span-1 aspect-square rounded-md bg-zinc-100 dark:bg-zinc-900 text-3xl sm:text-5xl font-bold text-zinc-600 dark:text-zinc-300 flex items-center justify-center border-2 border-transparent has-[:checked]:border-zinc-600">{attempt[4] ? getRowCorrect(index) : ''}</div>
          </div>
        )).reverse()}
        </div>
        <div className="border-t border-zinc-100 dark:border-zinc-900">
          <div className="grid justify-center h-24 max-w-2xl grid-cols-6 gap-5 px-4 mx-auto">
            {newFruits.map((fruit, index) => (
                !attempts.slice(-1)[0].includes(fruit) ? (
                  <button key={index} className="flex items-center justify-center col-span-1 text-fruit-5xl" onClick={handleFruitClick}>{fruit}</button>
                ) : (
                  <div key={index} className="flex items-center justify-center col-span-1 text-fruit-5xl"></div>
                )
              ))
            }
            {status === 'PLAYING' && (
              <button type="button" onClick={handleDeleteClick} className="flex items-center justify-center rounded-md dark:text-zinc-400">
                <span className="sr-only">Delete</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="" stroke="currentColor" className="w-10 h-10">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
      {status === 'GAME_OVER' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="absolute inset-0 bg-white rounded-lg overscroll-contain">
        <div className="fixed inset-0 flex items-center justify-center dark:bg-black dark:text-white">
          <div className="max-w-xl px-4 py-10 mx-auto text-center lg:p-20">
            <p className="mb-4 text-5xl font-bold">🥳</p>
            <h2 className="mb-4 text-3xl font-bold lg:text-5xl">You did it!</h2>
            {attempts.length < 5 ? (
              <p className="text-2xl leading-normal">You matched all the fruit in only <span className="inline-block font-bold text-blue-500">{attempts.length}</span> attempts. Nice job!</p>
            ) : attempts.length < 10 ? (
              <p className="text-2xl leading-normal">You matched all the fruit in only <span className="inline-block font-bold text-blue-500">{attempts.length}</span> attempts.</p>
            ) : (
              <p className="text-2xl leading-normal">It took awhile but you never gave up and matched all the fruit in <span className="inline-block font-bold text-blue-500">{attempts.length}</span> attempts!</p>
            )}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button type="button" className="px-4 py-1 text-lg text-white bg-blue-500 rounded-md hover:bg-blue-700 dark:text-zinc-100" onClick={reloadWindow}>
                New Game
              </button>
              <button type="button" className="px-4 py-1 text-lg font-semibold rounded-md bg-zinc-200 dark:bg-zinc-800 hover:text-white hover:bg-blue-700" onClick={handleCloseClick}>Close</button>
            </div>
          </div>
        </div>
      </motion.div>
      )}
      {isInfoOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="absolute inset-0 bg-white rounded-lg overscroll-contain ">
        <div className="fixed inset-0 flex items-start justify-center px-4 py-10 overflow-auto md:items-center lg:p-20 dark:bg-black dark:text-white">
          <div className="max-w-md mx-auto text-center">
            <p className="mb-4 text-5xl font-bold">🍎</p>
            <h2 className="mb-4 text-xl font-bold md:text-3xl">About Fruit Match</h2>
            <div  className="space-y-4 text-xl">
              <p>The Fruit Match game was built by <a href="https://zachpatrick.com/" className="underline transition-colors duration-200 decoration-blue-500 hover:text-blue-500" target="_blank" rel="noopener noreferrer">Zach Patrick</a> after watching this <a href="https://www.instagram.com/theklemfamily/reel/C3eBuogNdlc/" className="underline transition-colors duration-200 decoration-blue-500 hover:text-blue-500" target="_blank" rel="noopener noreferrer">Instagram video</a>.</p>
              <p>The objective of the game is to put the fruit in the correct order.</p>
              <p>After each attempt you will get a hint showing how many fruit you have correct.</p>
              <p>It&apos;s up to you to figure out which fruit are correct.</p>
              <p>Good luck and have fun!</p>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button type="button" className="px-4 py-1 text-lg font-semibold text-white bg-blue-500 rounded-md dark:bg-zinc-800 hover:bg-blue-700" onClick={() => setInfoOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      </motion.div>
      )}
    </div>
  );
}
