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

export type Fruit = keyof typeof fruitImages;
export const allFruits = Object.keys(fruitImages) as Fruit[];

export function FruitImage({
  fruit,
  decorative = false,
}: {
  fruit: Fruit;
  decorative?: boolean;
}) {
  return (
    <img
      src={fruitImages[fruit]}
      alt={decorative ? "" : fruit}
      draggable={false}
    />
  );
}

export function Hero({ party = false }: { party?: boolean }) {
  return (
    <div className="hero" aria-hidden="true">
      <img src={party ? celebrate : apple} alt="" />
      <span className="spark" />
      <span className="spark" />
      <span className="spark" />
      <span className="spark" />
    </div>
  );
}
