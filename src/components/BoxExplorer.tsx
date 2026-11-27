"use client";

import { useState } from "react";

const editions = [
  {
    city: "Austin",
    goods: "Prickly pear jam + wildflower honey",
    neighborhood: "South Congress",
    story:
      "South Congress makers turn Texas fruit into bright preserves. Each batch tastes like summer.",
    coordinates: "30.2672° N · 97.7431° W",
  },
  {
    city: "Seattle",
    goods: "Smoked sea salt + berry preserves",
    neighborhood: "Ballard",
    story:
      "Ballard makers pair coastal flavors with pantry staples. Each batch nods to the Northwest.",
    coordinates: "47.6062° N · 122.3321° W",
  },
  {
    city: "New Orleans",
    goods: "Praline pecans + chicory coffee",
    neighborhood: "Tremé",
    story:
      "Tremé makers turn classic flavors into neighborhood treats. Each bite carries local pride.",
    coordinates: "29.9511° N · 90.0715° W",
  },
  {
    city: "El Paso",
    goods: "Chile seasoning + agave syrup",
    neighborhood: "Segundo Barrio",
    story:
      "Segundo Barrio makers blend borderland ingredients into pantry finds. Each batch honors shared roots.",
    coordinates: "31.7619° N · 106.4850° W",
  },
] as const;

export default function BoxExplorer() {
  const [edition, setEdition] = useState<(typeof editions)[number]>(editions[0]);

  return (
    <section
      aria-label="Marlowby box explorer"
      className="flex min-w-0 items-center justify-center rounded-xl border border-rule bg-wash p-1 sm:p-6"
    >
      <div className="@container w-full min-w-0 max-w-[27rem] rounded-lg border border-terracotta-dark/30 bg-[#b56a50] p-2 shadow-lg sm:p-5">
        <div
          id="box-edition-preview"
          aria-live="polite"
          className="grid animate-fade-in grid-cols-1 gap-3 @2xs:grid-cols-2"
          key={edition.city}
        >
          <figure className="relative aspect-square overflow-hidden rounded border border-dashed border-white/60 bg-[#d7b99f]">
            <span className="absolute inset-x-2 top-2 rounded bg-paper/90 px-1 py-1 text-center text-[9px] font-bold tracking-wide text-ink sm:text-[10px]">
              01 · SMALL-BATCH GOODS
            </span>
            <span className="absolute inset-2 flex items-center justify-center text-center text-xs text-ink/70">
              Product photo placeholder
            </span>
            <figcaption className="absolute inset-x-2 bottom-2 rounded bg-paper/95 px-2 py-2 text-center text-xs leading-4 font-semibold text-ink">
              {edition.goods}
            </figcaption>
          </figure>

          <article className="flex aspect-square min-h-0 flex-col justify-between overflow-hidden rounded border border-rule bg-paper p-2 text-ink sm:p-3">
            <p className="text-[8px] font-bold tracking-wide text-terracotta sm:text-[10px]">
              FIELD NOTES · ISSUE 04
            </p>
            <div className="my-1 border-y border-rule py-1">
              <h2 className="text-sm leading-tight font-bold">{edition.neighborhood}</h2>
              <p className="mt-1 text-[10px] leading-3 text-copy-muted">{edition.story}</p>
            </div>
            <p className="text-[8px] leading-3 font-semibold tracking-tight sm:text-[10px]">
              {edition.coordinates}
            </p>
          </article>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded bg-paper px-2 py-3">
          <span className="shrink-0 border border-ink px-1 py-1 text-[10px] font-bold tracking-[0.12em] text-ink">
            MARLOWBY
          </span>
          <div role="group" aria-label="Choose a city edition" className="flex flex-wrap gap-0.5">
            {editions.map((item) => (
              <button
                key={item.city}
                type="button"
                aria-pressed={edition.city === item.city}
                aria-controls="box-edition-preview"
                onClick={() => setEdition(item)}
                className={`shrink-0 whitespace-nowrap rounded px-1.5 py-2 text-[10px] font-semibold transition-colors ${
                  edition.city === item.city
                    ? "bg-terracotta text-white"
                    : "text-ink hover:bg-wash"
                }`}
              >
                {item.city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
