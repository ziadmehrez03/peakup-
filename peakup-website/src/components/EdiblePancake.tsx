import { useEffect, useId, useRef, useState, type CSSProperties, type MouseEvent } from "react";

import pancakeUrl from "@/assets/pancake.webp";
import {
  BITES_PER_PACK,
  BITES_PER_PANCAKE,
  PACK_CALORIES,
  PACK_PROTEIN_G,
  PANCAKES_PER_PACK,
  caloriesForBites,
  proteinForBites,
} from "@/lib/site";

type Point = { x: number; y: number };
type Bite = Point & { id: number; spin: number };
type Crumb = { dx: number; dy: number; rot: number; size: number };
type Effect = Point & { id: number; label: string; crumbs: Crumb[] };
type Phase = "ready" | "gulp" | "done";

const BITE_RADIUS = 19;
const TEETH = 9;
const SHOUTS = ["CHOMP!", "NOM!", "GAINS!", "BEAST BITE!", "CRUNCH!", "FUEL!"];

function isEdible(point: Point, bites: Bite[]): boolean {
  if (Math.hypot(point.x - 50, point.y - 50) > 47) return false;
  return bites.every((bite) => Math.hypot(point.x - bite.x, point.y - bite.y) > BITE_RADIUS * 0.8);
}

function pickSpot(bites: Bite[]): Point {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 22 + Math.random() * 22;
    const point = { x: 50 + Math.cos(angle) * distance, y: 50 + Math.sin(angle) * distance };
    if (isEdible(point, bites)) return point;
  }
  return { x: 50, y: 50 };
}

function makeCrumbs(): Crumb[] {
  return Array.from({ length: 6 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 70;
    return {
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance + 30,
      rot: Math.random() * 360,
      size: 5 + Math.random() * 7,
    };
  });
}

export function EdiblePancake() {
  const maskId = useId();
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);
  const [bites, setBites] = useState<Bite[]>([]);
  const [totalBites, setTotalBites] = useState(0);
  const [pancakeNo, setPancakeNo] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [effects, setEffects] = useState<Effect[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const protein = proteinForBites(totalBites);
  const calories = caloriesForBites(totalBites);
  const pancakesEaten = Math.floor(totalBites / BITES_PER_PANCAKE);

  function handleBite(event: MouseEvent<HTMLButtonElement>) {
    if (phase !== "ready") return;
    const rect = event.currentTarget.getBoundingClientRect();
    // detail is 0 for keyboard activation: no pointer position, so pick a spot.
    const clicked: Point | null =
      event.detail === 0
        ? null
        : {
            x: ((event.clientX - rect.left) / rect.width) * 100,
            y: ((event.clientY - rect.top) / rect.height) * 100,
          };
    const spot = clicked && isEdible(clicked, bites) ? clicked : pickSpot(bites);

    nextId.current += 1;
    const id = nextId.current;
    const newBites = [...bites, { ...spot, id, spin: Math.random() * 40 }];
    const newTotal = totalBites + 1;
    const label = SHOUTS[Math.floor(Math.random() * SHOUTS.length)] ?? "CHOMP!";

    setBites(newBites);
    setTotalBites(newTotal);
    setEffects((current) => [...current, { ...spot, id, label, crumbs: makeCrumbs() }]);
    later(() => setEffects((current) => current.filter((effect) => effect.id !== id)), 900);

    event.currentTarget.animate(
      [
        { transform: "none" },
        { transform: "scale(0.94) rotate(-3deg)" },
        { transform: "scale(1.03) rotate(2deg)" },
        { transform: "none" },
      ],
      { duration: 260, easing: "ease-out" },
    );

    if (newBites.length >= BITES_PER_PANCAKE) {
      setPhase("gulp");
      later(() => {
        setBites([]);
        if (newTotal >= BITES_PER_PACK) {
          setPhase("done");
        } else {
          setPancakeNo((current) => current + 1);
          setPhase("ready");
        }
      }, 380);
    }
  }

  function restart() {
    setBites([]);
    setTotalBites(0);
    setPancakeNo((current) => current + 1);
    setPhase("ready");
  }

  return (
    <div className="mx-auto w-full max-w-md min-w-0">
      <div className="relative aspect-square">
        <div
          aria-hidden="true"
          className="absolute inset-[6%] rounded-full bg-lime-foreground/15 blur-xl lg:blur-2xl"
        />

        {phase === "done" ? (
          <div className="animate-drop-in absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-4 border-lime-foreground bg-background p-2 text-center shadow-hard md:rounded-full md:p-8">
            <p className="font-display text-xl leading-none font-black text-primary italic sm:text-4xl md:text-5xl lg:text-6xl">
              PACK DEMOLISHED
            </p>
            <p className="mt-3 hidden max-w-64 text-sm text-muted-foreground md:block">
              That was {PACK_PROTEIN_G}g of protein in {PACK_CALORIES} calories. The real ones taste
              better.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5 sm:mt-4 md:mt-5 md:gap-2">
              <a
                href="#order"
                className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold md:px-5 md:py-2.5 md:text-sm text-primary-foreground transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                Order the real thing
              </a>
              <button
                type="button"
                onClick={restart}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold md:px-5 md:py-2.5 md:text-sm text-foreground transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                Eat another pack
              </button>
            </div>
          </div>
        ) : (
          <button
            key={pancakeNo}
            type="button"
            onClick={handleBite}
            aria-label="Take a bite of the pancake"
            className="animate-drop-in absolute inset-0 cursor-pointer touch-manipulation rounded-full select-none focus-visible:ring-4 focus-visible:ring-lime-foreground focus-visible:outline-hidden"
          >
            <svg
              viewBox="0 0 100 100"
              className={`size-full lg:pancake-shadow ${phase === "gulp" ? "animate-gulp" : ""}`}
              aria-hidden="true"
            >
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                <rect width="100" height="100" fill="white" />
                {bites.map((bite) => (
                  <g key={bite.id} fill="black">
                    <circle cx={bite.x} cy={bite.y} r={BITE_RADIUS} />
                    {Array.from({ length: TEETH }, (_, tooth) => {
                      const angle = ((tooth * 360) / TEETH + bite.spin) * (Math.PI / 180);
                      return (
                        <circle
                          key={tooth}
                          cx={bite.x + Math.cos(angle) * BITE_RADIUS}
                          cy={bite.y + Math.sin(angle) * BITE_RADIUS}
                          r={4.6}
                        />
                      );
                    })}
                  </g>
                ))}
              </mask>
              <image
                href={pancakeUrl}
                width="100"
                height="100"
                mask={`url(#${maskId})`}
                preserveAspectRatio="xMidYMid meet"
              />
            </svg>
          </button>
        )}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {effects.map((effect) => (
            <div
              key={effect.id}
              className="absolute"
              style={{ left: `${effect.x}%`, top: `${effect.y}%` }}
            >
              {effect.crumbs.map((crumb, index) => (
                <span
                  key={index}
                  className="animate-crumb absolute rounded-[35%] bg-honey"
                  style={
                    {
                      width: crumb.size,
                      height: crumb.size,
                      "--dx": `${crumb.dx}px`,
                      "--dy": `${crumb.dy}px`,
                      "--rot": `${crumb.rot}deg`,
                    } as CSSProperties
                  }
                />
              ))}
              <span className="animate-pop-up absolute rounded-md bg-lime-foreground px-2 py-1 font-display text-lg sm:px-2.5 sm:text-2xl leading-none font-black whitespace-nowrap text-primary italic">
                {effect.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-2xl bg-lime-foreground p-3 text-foreground sm:p-5 lg:mt-6 lg:shadow-glow">
        <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
          <div>
            <p className="text-[0.6rem] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs sm:tracking-widest">
              Protein loaded
            </p>
            <p className="font-display text-3xl leading-none font-black text-primary italic sm:text-5xl">
              <span data-testid="protein-count">{protein}</span>
              <span className="text-lg sm:text-2xl">g</span>
              <span className="ml-1 text-sm text-muted-foreground sm:ml-2 sm:text-xl">
                / {PACK_PROTEIN_G}g
              </span>
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[0.6rem] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs sm:tracking-widest">
              Calories
            </p>
            <p className="font-display text-xl leading-none font-black italic sm:text-3xl">
              {calories}
            </p>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Pack eaten"
          aria-valuemin={0}
          aria-valuemax={BITES_PER_PACK}
          aria-valuenow={totalBites}
          className="mt-3 h-2 overflow-hidden rounded-full bg-secondary sm:mt-4 sm:h-3"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
            style={{ width: `${(totalBites / BITES_PER_PACK) * 100}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground sm:mt-3 sm:gap-3 sm:text-sm">
          <p aria-live="polite">
            {totalBites === 0
              ? "Tap the pancake to take a bite."
              : phase === "done"
                ? "Whole pack gone. Beast mode."
                : `${pancakesEaten} of ${PANCAKES_PER_PACK} pancakes down.`}
          </p>
          <div className="flex shrink-0 gap-1.5" aria-hidden="true">
            {Array.from({ length: PANCAKES_PER_PACK }, (_, index) => (
              <span
                key={index}
                className={`size-2 rounded-full sm:size-3 ${index < pancakesEaten ? "bg-primary" : "bg-secondary"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
