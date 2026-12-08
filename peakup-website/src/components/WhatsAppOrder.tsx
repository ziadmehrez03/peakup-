import { MessageCircle, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { FLAVOR_SWATCH } from "@/components/Flavors";
import {
  FLAVORS,
  MAX_PACKS,
  WHATSAPP_DISPLAY,
  formatLL,
  orderTotal,
  whatsappOrderUrl,
  type FlavorId,
} from "@/lib/site";

const STEPPER =
  "flex size-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-card focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden disabled:opacity-40";

export function WhatsAppOrder({
  flavor,
  onFlavorChange,
}: {
  flavor: FlavorId;
  onFlavorChange: (flavor: FlavorId) => void;
}) {
  const [quantity, setQuantity] = useState(1);

  const changeQuantity = (delta: number) =>
    setQuantity((current) => Math.min(MAX_PACKS, Math.max(1, current + delta)));

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:rounded-3xl sm:p-8">
      <fieldset>
        <legend className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Which topping?
        </legend>
        <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-3">
          {FLAVORS.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-2xl border-2 border-border bg-background px-3 py-2 text-sm font-semibold sm:py-3 transition-colors hover:bg-secondary has-checked:border-primary has-checked:bg-secondary has-focus-visible:ring-3 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                name="flavor"
                value={option.id}
                checked={flavor === option.id}
                onChange={() => onFlavorChange(option.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`size-5 shrink-0 rounded-full border border-border ${FLAVOR_SWATCH[option.id]}`}
              />
              <span className="min-w-0">{option.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-5 text-xs font-semibold tracking-widest text-muted-foreground uppercase sm:mt-8">
        How many packs?
      </p>
      <div className="mt-3 grid items-center gap-3 rounded-2xl bg-secondary p-3 sm:mt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4 sm:p-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Total
          </p>
          <p
            data-testid="order-total"
            className="truncate font-display text-2xl leading-none font-black text-primary italic sm:text-3xl"
          >
            {formatLL(orderTotal(quantity))}
          </p>
        </div>
        <div
          className="flex shrink-0 items-center justify-between gap-2"
          role="group"
          aria-label="Number of packs"
        >
          <button
            type="button"
            onClick={() => changeQuantity(-1)}
            disabled={quantity <= 1}
            aria-label="Remove a pack"
            className={STEPPER}
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span
            data-testid="order-quantity"
            aria-live="polite"
            className="w-9 text-center font-display text-3xl font-black italic"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => changeQuantity(1)}
            disabled={quantity >= MAX_PACKS}
            aria-label="Add a pack"
            className={STEPPER}
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <a
        href={whatsappOrderUrl(quantity, flavor)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-3 text-sm font-bold sm:mt-6 sm:h-14 sm:px-6 sm:text-lg text-primary-foreground transition-transform hover:scale-[1.02] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden"
      >
        <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
        Order on WhatsApp
      </a>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Opens a chat with {WHATSAPP_DISPLAY} with your order already written. Just press send.
      </p>
    </div>
  );
}
