import { useState } from 'react';
import type { MetaFunction } from "@remix-run/node";
import { motion } from "framer-motion";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const allFruits = ['🍎', '🍌', '🍉', '🍓', '🍒', '🍍', '🥭', '🥝', '🍑', '🫐', '🍊', '🍇', '🍈', '🍋', '🍏', '🍐'];
const fruits = shuffle([...allFruits]).splice(0, 5);
const newFruits = shuffle([...fruits]);

export default function Index() {
  const [attempts, setAttempts] = useState([[]]);
  const [status, setStatus] = useState('PLAYING');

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
    }
  }

  function handleCloseClick() {
    setStatus('GAME_OVER:CLOSED');
  }

  return (
    <div className="dark:bg-black" style={{ height: '100dvh' }}>
      <div className="max-w-2xl p-4 lg:p-10 mx-auto text-center space-y-5">
        <h1 className="text-3xl h-14 lg:text-4xl font-bold mb-10 dark:text-gray-100">Fruit Match Game</h1>
        <div className="h-[calc(100dvh-40px-20px-32px-56px-80px)] lg:h-[calc(100dvh-40px-20px-80px-56px-80px)] overflow-y-auto flex flex-col-reverse gap-4">
        {attempts.map((attempt, index) => (
          <div className="grid grid-cols-6 gap-4" key={index}>
            <label htmlFor={`attempt-${index}-col-1`} className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[0]}<input id={`attempt-${index}-col-1`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-2`} className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[1]}<input id={`attempt-${index}-col-2`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-3`} className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[2]}<input id={`attempt-${index}-col-3`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-4`} className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[3]}<input id={`attempt-${index}-col-4`} type="checkbox" className="hidden" /></label>
            <label htmlFor={`attempt-${index}-col-5`} className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[4]}<input id={`attempt-${index}-col-5`} type="checkbox" className="hidden" /></label>
            <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-900 text-3xl sm:text-5xl font-bold text-gray-600 dark:text-gray-300 flex items-center justify-center border-2 border-transparent has-[:checked]:border-gray-600">{attempt[4] ? getRowCorrect(index) : ''}</div>
          </div>
        )).reverse()}
        </div>
        <div className="grid grid-cols-6 gap-5 justify-center h-20">
          {newFruits.map((fruit, index) => (
              !attempts.slice(-1)[0].includes(fruit) ? (
                <button key={index} className="col-span-1 aspect-square text-5xl flex items-center justify-center" onClick={handleFruitClick}>{fruit}</button>
              ) : (
                <div key={index} className="col-span-1 aspect-square text-5xl flex items-center justify-center"></div>
              )
            ))
          }
        </div>
      </div>
      {status === 'GAME_OVER' && (
        <div>
          <motion.div initial={{ opacity: 0, y: "-100dvh" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="bg-white absolute inset-0 transform -translate-x-full -translate-y-full rounded-lg">
            <div className="fixed inset-0 dark:bg-black dark:text-white">
              <div className="max-w-xl mx-auto px-4 py-10 lg:p-20">
                <h2 className="text-3xl lg:text-5xl font-bold mb-4">You did it!</h2>
                {attempts.length < 5 ? (
                  <p className="text-2xl leading-normal">You matched all the fruit in only {attempts.length} attempts. Nice job!</p>
                ) : attempts.length < 10 ? (
                  <p className="text-2xl leading-normal">You matched all the fruit in only {attempts.length} attempts.</p>
                ) : (
                  <p className="text-2xl leading-normal">It took awhile but you never gave up and matched all the fruit in {attempts.length} attempts! Don&apos;t feel too bad. There&apos;s always next time!</p>
                )}
                <button type="button" className="bg-blue-500 rounded-md text-lg font-semibold px-4 py-1 mt-4 hover:bg-blue-700" onClick={handleCloseClick}>Close</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
