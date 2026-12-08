import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  BicepsFlexed,
  CandyOff,
  FlaskConicalOff,
  Instagram,
  MessageCircle,
} from "lucide-react";

import logoUrl from "@/assets/peakup-logo.png";
import packUrl from "@/assets/peakup-pack.jpg";
import pancakeUrl from "@/assets/pancake.webp";
import { EdiblePancake } from "@/components/EdiblePancake";
import { Flavors } from "@/components/Flavors";
import { WhatsAppOrder } from "@/components/WhatsAppOrder";
import {
  DEFAULT_FLAVOR,
  FLAVORS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PACK_CALORIES,
  PACK_PROTEIN_G,
  PACK_WEIGHT_G,
  PRICE_LL,
  WHATSAPP_DISPLAY,
  formatLL,
  whatsappOrderUrl,
  type FlavorId,
} from "@/lib/site";

const TITLE = "Peak up Pancake Bites — 40g protein, 390 calories";
const DESCRIPTION =
  "High-protein pancake bites for people who train: 40g protein, 390 calories, no added sugar, no preservatives. Take a bite, then order yours.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: pancakeUrl, fetchPriority: "high" }],
  }),
  component: Index,
});

const CLAIMS = [
  {
    icon: BicepsFlexed,
    title: "High protein",
    text: `${PACK_PROTEIN_G}g in every pack, from whey and egg white.`,
  },
  { icon: CandyOff, title: "No added sugar", text: "None added to the pancake bites." },
  {
    icon: FlaskConicalOff,
    title: "No preservatives",
    text: "Nothing added to make it last longer.",
  },
];

const NUTRITION: { label: string; value: string; sub?: boolean }[] = [
  { label: "Calories", value: "390 kcal" },
  { label: "Protein", value: "40 g" },
  { label: "Total carbohydrate", value: "39 g" },
  { label: "Dietary fiber", value: "5 g", sub: true },
  { label: "Total sugars", value: "~15 g", sub: true },
  { label: "Sugar from honey", value: "15 g", sub: true },
  { label: "Total fat", value: "~9 g" },
  { label: "Saturated fat", value: "~3.5 g", sub: true },
  { label: "Trans fat", value: "~0.5 g", sub: true },
  { label: "Cholesterol", value: "~0.17 g" },
  { label: "Sodium", value: "~0.53 g" },
];

const INGREDIENTS = [
  "Whole wheat flour",
  "Concentrated whey protein",
  "Half-skimmed milk",
  "Egg white",
  "Honey",
  "Baking powder",
  "Vanilla extract",
];

function Index() {
  const [flavor, setFlavor] = useState<FlavorId>(DEFAULT_FLAVOR);

  return (
    <div className="min-h-screen overflow-x-clip">
      <div className="bg-lime text-lime-foreground">
        <header className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:gap-4 sm:px-8 sm:py-4">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-3 rounded-full focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:outline-hidden"
          >
            <img
              src={logoUrl}
              alt="Peak up logo"
              width={56}
              height={56}
              className="size-11 shrink-0 rounded-full sm:size-14"
            />
            <span className="hidden truncate font-display text-2xl font-black italic sm:inline">
              PEAKUP
            </span>
          </a>
          <nav aria-label="Main" className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href="#flavors"
              className="rounded-full px-2.5 py-2 text-sm font-semibold hover:bg-lime-foreground/10 focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:outline-hidden sm:px-4"
            >
              Flavors
            </a>
            <a
              href="#nutrition"
              className="rounded-full px-2.5 py-2 text-sm font-semibold hover:bg-lime-foreground/10 focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:outline-hidden sm:px-4"
            >
              Nutrition
            </a>
            <a
              href="#order"
              className="rounded-full bg-lime-foreground px-4 py-2 text-sm font-bold whitespace-nowrap text-primary transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-lime focus-visible:outline-hidden sm:px-5 sm:py-2.5"
            >
              Order now
            </a>
          </nav>
        </header>

        <main id="top">
          <section className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-3 px-4 pt-4 pb-8 sm:px-8 lg:gap-6 lg:pt-10 lg:pb-24">
            <div className="min-w-0">
              <p className="inline-block -skew-x-6 bg-lime-foreground px-2 py-1 text-[0.65rem] font-bold tracking-[0.12em] text-primary uppercase sm:px-3 sm:text-xs sm:tracking-[0.25em]">
                Hungry for growth
              </p>
              <h1 className="mt-3 font-display text-[11vw] leading-[0.82] font-black italic sm:mt-5 md:text-[5.5rem] lg:text-[9.5rem]">
                PANCAKE
                <span className="block text-foreground [text-shadow:2px_2px_0_var(--lime-foreground)] md:[text-shadow:4px_4px_0_var(--lime-foreground)]">
                  BITES
                </span>
              </h1>
              <p className="mt-3 max-w-md text-sm font-medium sm:text-lg lg:mt-6">
                {PACK_PROTEIN_G}g of protein and {PACK_CALORIES} calories in one pack. Built for
                after the last set, not for cheat day.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 lg:mt-8 lg:gap-3">
                <a
                  href="#order"
                  className="rounded-full bg-lime-foreground px-4 py-2 text-sm font-bold text-primary transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-lime focus-visible:outline-hidden lg:px-7 lg:py-3.5 lg:text-base"
                >
                  Order — {formatLL(PRICE_LL)}
                </a>
                <a
                  href="#nutrition"
                  className="rounded-full border-2 border-lime-foreground px-4 py-1.5 text-sm font-bold transition-colors hover:bg-lime-foreground hover:text-primary focus-visible:ring-3 focus-visible:ring-lime-foreground focus-visible:outline-hidden lg:px-7 lg:py-3 lg:text-base"
                >
                  See the numbers
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold sm:text-sm lg:mt-8">
                <ArrowDown
                  className="animate-nudge size-4 shrink-0 -rotate-90"
                  aria-hidden="true"
                />
                Go on. Tap the pancake and eat it.
              </p>
            </div>

            <EdiblePancake />
          </section>
        </main>
      </div>

      <section aria-label="Why Peak up" className="border-b border-border">
        <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-3 px-4 sm:gap-px sm:px-8">
          {CLAIMS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex min-w-0 flex-col items-start gap-2 py-5 sm:flex-row sm:gap-4 sm:py-8 sm:pr-6"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground sm:size-12">
                <Icon className="size-5 sm:size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-base leading-none font-extrabold italic sm:text-2xl">
                  {title.toUpperCase()}
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Flavors selected={flavor} onSelect={setFlavor} />

      <section id="nutrition" className="mx-auto max-w-6xl px-4 py-10 sm:px-8 lg:py-20">
        <div className="grid grid-cols-2 items-start gap-4 lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">
              What's in the pack
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[0.9] font-black italic sm:text-6xl lg:mt-3 lg:text-7xl">
              MACROS THAT
              <span className="block text-primary">DO THE WORK</span>
            </h2>
            <p className="mt-3 max-w-md text-xs text-muted-foreground sm:text-base lg:mt-5">
              One {PACK_WEIGHT_G}g pack covers a serious post-workout protein hit, with your choice
              of honey, white chocolate or chocolate on top.
            </p>

            <div className="mt-5 max-w-sm rotate-[-2deg] lg:mt-8">
              <img
                src={packUrl}
                alt="A pack of Peak up Pancake Bites held in a hand, showing the 40g protein and 390 calories label"
                width={920}
                height={920}
                loading="lazy"
                className="aspect-square w-full rounded-2xl border-2 border-primary object-cover sm:rounded-3xl sm:border-4"
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-10">
              <div>
                <h3 className="font-display text-xl font-extrabold text-primary italic">
                  INGREDIENTS
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {INGREDIENTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-primary italic">
                  TOPPINGS
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {FLAVORS.map((item) => (
                    <li key={item.id}>{item.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border-2 border-primary bg-card p-3 sm:rounded-3xl sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b-4 border-primary pb-3 sm:pb-4">
              <h3 className="font-display text-2xl leading-none font-black italic sm:text-5xl">
                NUTRITION <span className="text-primary">FACTS</span>
              </h3>
              <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
                Net weight {PACK_WEIGHT_G}g
              </p>
            </div>
            <p className="mt-3 text-[0.65rem] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs sm:tracking-widest">
              Amount per serving
            </p>
            <dl className="mt-2">
              {NUTRITION.map((row) => (
                <div
                  key={row.label}
                  className={`flex items-baseline justify-between gap-2 border-b border-border py-1.5 sm:gap-4 sm:py-2.5 ${row.sub ? "pl-3 text-xs text-muted-foreground sm:pl-5 sm:text-sm" : "text-xs font-semibold sm:text-base"}`}
                >
                  <dt className="min-w-0">{row.label}</dt>
                  <dd
                    className={
                      row.sub
                        ? "shrink-0"
                        : "shrink-0 font-display text-lg leading-none font-extrabold italic sm:text-2xl"
                    }
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Values marked ~ are approximate. Contains wheat, milk, egg and peanuts.
            </p>
          </div>
        </div>
      </section>

      <section id="order" className="border-t border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl grid-cols-[2fr_3fr] gap-4 px-4 py-10 sm:px-8 lg:gap-10 lg:py-20">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">Order</p>
            <h2 className="mt-2 font-display text-3xl leading-[0.9] font-black italic sm:text-6xl lg:mt-3 lg:text-7xl">
              FEED THE
              <span className="block text-primary">SHARK</span>
            </h2>
            <p className="mt-3 text-xs text-muted-foreground sm:text-base lg:mt-5">
              Pick your topping and how many packs you want, then send the order straight to our
              WhatsApp. We'll reply there to confirm delivery.
            </p>
            <p className="mt-4 font-display text-2xl leading-none font-black text-primary italic sm:text-6xl lg:mt-8">
              {formatLL(PRICE_LL)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              per pack · {PACK_PROTEIN_G}g protein · {PACK_CALORIES} cal
            </p>
          </div>
          <WhatsAppOrder flavor={flavor} onFlavorChange={setFlavor} />
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-8 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={logoUrl}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              className="size-11 shrink-0 rounded-full"
            />
            <p className="hidden truncate text-sm text-muted-foreground sm:block">
              Peak up · Hungry for growth
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Peak up on Instagram, @${INSTAGRAM_HANDLE}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <Instagram className="size-4" aria-hidden="true" />
              <span>@{INSTAGRAM_HANDLE}</span>
            </a>
            <a
              href={whatsappOrderUrl(1)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message Peak up on WhatsApp at ${WHATSAPP_DISPLAY}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{WHATSAPP_DISPLAY}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
