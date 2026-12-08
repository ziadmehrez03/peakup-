import { FLAVORS, type FlavorId } from "@/lib/site";

export const FLAVOR_SWATCH: Record<FlavorId, string> = {
  honey: "bg-honey",
  "white-chocolate": "bg-white-choco",
  chocolate: "bg-choco",
};

export function Flavors({
  selected,
  onSelect,
}: {
  selected: FlavorId;
  onSelect: (flavor: FlavorId) => void;
}) {
  return (
    <section id="flavors" className="border-b border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 lg:py-20">
        <p className="text-xs font-bold tracking-[0.25em] text-primary uppercase">Toppings</p>
        <h2 className="mt-2 font-display text-4xl leading-[0.9] font-black italic sm:text-6xl lg:mt-3 lg:text-7xl">
          PICK YOUR
          <span className="block text-primary">DIP</span>
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base lg:mt-5">
          Every pack comes with one topping on the side. Three to choose from.
        </p>

        <ul className="mt-5 grid grid-cols-3 gap-2 sm:gap-5 lg:mt-10">
          {FLAVORS.map((flavor) => {
            const active = flavor.id === selected;
            return (
              <li key={flavor.id}>
                <a
                  href="#order"
                  onClick={() => onSelect(flavor.id)}
                  aria-label={`Order with ${flavor.name} topping`}
                  className={`group flex h-full flex-col items-center rounded-2xl border-2 bg-card p-2.5 text-center sm:rounded-3xl sm:p-6 transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden ${active ? "border-primary" : "border-border"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`relative size-16 rounded-full border-4 sm:size-28 border-background shadow-glow transition-transform group-hover:scale-105 ${FLAVOR_SWATCH[flavor.id]}`}
                  >
                    <span className="absolute top-[18%] left-[20%] h-[18%] w-[34%] -rotate-[28deg] rounded-full bg-white/35 blur-[2px]" />
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-none font-black italic sm:mt-5 sm:text-3xl">
                    {flavor.name.toUpperCase()}
                  </h3>
                  <p className="mt-2 hidden text-sm text-muted-foreground sm:block">
                    {flavor.note}
                  </p>
                  <span className="mt-auto pt-2 text-xs font-bold text-primary sm:pt-4 sm:text-sm">
                    {active ? "Selected · order it" : "Order this one"}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
