export default function Row({ attempt, index, getRowCorrect }) {
  return (
    <div className="grid grid-cols-6 gap-4">
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl flex items-center justify-center">{attempt[0]}</div>
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl flex items-center justify-center">{attempt[1]}</div>
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl flex items-center justify-center">{attempt[2]}</div>
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl flex items-center justify-center">{attempt[3]}</div>
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl flex items-center justify-center">{attempt[4]}</div>
      <div className="col-span-1 aspect-square rounded-md bg-gray-100 dark:bg-gray-950 text-3xl sm:text-5xl font-bold text-gray-600 dark:text-gray-300 flex items-center justify-center">{attempt[4] ? getRowCorrect(index) : ''}</div>
    </div>
  )
}