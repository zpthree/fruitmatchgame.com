import { useState } from "react";
import { FruitImage, type Fruit } from "./Fruit";

function MarkableFruit({
  fruit,
  guess,
  position,
}: {
  fruit: Fruit;
  guess: number;
  position: number;
}) {
  const [marked, setMarked] = useState(false);
  return (
    <button
      type="button"
      className="slot"
      aria-pressed={marked}
      aria-label={`Mark ${fruit}, guess ${guess}, spot ${position}`}
      onClick={() => setMarked(!marked)}
    >
      <FruitImage fruit={fruit} />
    </button>
  );
}

type RowProps = {
  fruits: Fruit[];
  score?: number;
  guess?: number;
};

export function Row({ fruits, score, guess }: RowProps) {
  return (
    <div className="fruit-row">
      {Array.from({ length: 5 }, (_, i) => {
        const fruit = fruits[i];
        if (!fruit)
          return (
            <div
              key={i}
              className={i === fruits.length ? "slot next" : "slot empty"}
            />
          );
        if (guess !== undefined)
          return (
            <MarkableFruit
              key={i}
              fruit={fruit}
              guess={guess}
              position={i + 1}
            />
          );
        return (
          <div key={i} className="slot">
            <FruitImage fruit={fruit} />
          </div>
        );
      })}
      <div className="score" data-score={score ?? "pending"}>
        {score === undefined ? (
          <span aria-hidden="true">?</span>
        ) : (
          <>
            {score}
            <span className="sr-only"> in the right spot</span>
          </>
        )}
      </div>
    </div>
  );
}
