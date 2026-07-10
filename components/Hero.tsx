"use client";

import HeroStage from "./HeroStage";
import HeroCanvas from "./HeroCanvas";
import ViviaWordmark from "./ViviaWordmark";
import HeroGlassCard from "./HeroGlassCard";
import HeroOutroQuote from "./HeroOutroQuote";

/**
 * Hero — drop-in wrapper that mounts the layered WebGL hero exactly as tuned:
 * a subject cutout that shatters + colour-splits under the cursor, over the
 * "VIVIA" wordmark (now live, animatable SVG — see ViviaWordmark), then blurs /
 * scales / fades to black as you scroll past it.
 *
 * Point base/head at your two layer images in /public/hero, set `heading` for
 * SEO, and drop your first section below with `-mt-[55vh]` on a solid black so
 * the hero cross-dissolves into it.
 *
 * The prop values below are the shipped tuning — change them to taste.
 */

// 1×1 transparent PNG — neutralises the shader's image `text` layer, since the
// wordmark is now a live SVG overlay (<ViviaWordmark>) instead of a baked image.
const TRANSPARENT =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

export default function Hero({
  heading,
  base = "/hero/bg.png",
  head = "/hero/head.png",
}: {
  heading: string;
  base?: string;
  head?: string;
}) {
  return (
    <>
      {/* real heading for SEO / screen readers */}
      <h1 className="sr-only">{heading}</h1>

      {/* pins the hero, fades it out, assembles the outro quote (word-scatter),
          then reveals the proof stats bottom-left one scroll-step at a time
          before releasing into normal scroll */}
      <HeroStage
        fadeVh={230}
        overlay={
          <HeroOutroQuote text="We don’t just build websites. We build brand worlds that win." />
        }
      >
        <HeroCanvas
          base={base}
          text={TRANSPARENT}
          head={head}
          className="absolute inset-0"
          // text layer disabled (wordmark is the live SVG below); rect unused
          textRect={[0, 0, 1, 1]}
          blur={0}
          bulge={0}
          // shatter: fine pieces, locked tight to the cursor, morphing fast
          shScale={30}
          shAmount={0.055}
          shMaskR={0.22}
          shPos={[0.5, 0.5]}
          shTrack={1.0}
          shSpeed={0.8}
          shSmooth={0.08}
        />

        {/* the wordmark — live, animatable SVG spine on the left (V at top) */}
        <ViviaWordmark />

        {/* frosted glass card — signature line from the VIVIA copy (bottom-right) */}
        <div className="pointer-events-none absolute bottom-28 right-6 z-20 hidden md:right-10 lg:block">
          <HeroGlassCard />
        </div>

        {/* explore label — bottom-left */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end px-6 pb-8 md:px-12 md:pb-10"
          style={{
            fontFamily: "var(--font-jbmono), ui-monospace, monospace",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            color: "var(--color-foreground)",
          }}
        >
          <span
            data-split
            className="inline-flex shrink-0 items-center gap-2 text-[0.72rem] font-semibold md:text-[0.8rem]"
          >
            Explore <span aria-hidden>↓</span>
          </span>
        </div>
      </HeroStage>
    </>
  );
}
