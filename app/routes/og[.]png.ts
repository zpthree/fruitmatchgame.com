import { join } from "node:path";
import {
  createCanvas,
  GlobalFonts,
  loadImage,
  type Image,
} from "@napi-rs/canvas";
import { redirect, type LoaderFunctionArgs } from "@remix-run/node";
import pixelFont from "@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2";
import scorecard from "~/images/scorecard.png";
import { formatTime, parseSharedStats } from "~/score";

let template: Promise<Image> | undefined;

export async function loader({ request }: LoaderFunctionArgs) {
  const stats = parseSharedStats(new URL(request.url).searchParams);
  if (!stats) return redirect("/fruit-match.png");

  // Remix copies both assets into public/build for production and development.
  if (!template) {
    GlobalFonts.registerFromPath(join("public", pixelFont), "Score");
    template = loadImage(join("public", scorecard));
  }

  const background = await template;
  const canvas = createCanvas(background.width, background.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(background, 0, 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "56px Score";

  // Center each value below its label, fitting unusually long scores to the column.
  ctx.fillStyle = "#83b4ff";
  ctx.fillText(String(stats.attempts), 362, 505, 324);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(formatTime(stats.time), 780, 505, 444);

  return new Response(await canvas.encode("png"), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
