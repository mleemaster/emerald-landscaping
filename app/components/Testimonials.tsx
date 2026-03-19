/*
  Testimonials carousel — horizontal scroll cards with emerald dark theme,
  star ratings, and client details for landscaping projects.
*/
"use client";

import { useRef, useState, useCallback, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Jennifer & Mark Stevens",
    project: "Full Landscape Redesign",
    quote:
      "Emerald completely reimagined our half-acre property. The design team listened to every detail — from the native wildflower beds to the stone pathway winding through the backyard. It feels like a private botanical garden now.",
    stars: 5,
  },
  {
    id: 2,
    name: "Tom Albright",
    project: "Weekly Lawn Maintenance",
    quote:
      "I've tried three other lawn services in the area. Emerald is the only one that shows up consistently, communicates clearly, and actually cares about the health of the grass — not just making it look good for a day.",
    stars: 5,
  },
  {
    id: 3,
    name: "Priya & Raj Kapoor",
    project: "Backyard Patio & Fire Pit",
    quote:
      "The hardscaping team built us a flagstone patio with a custom fire pit that's become the center of every family gathering. The craftsmanship is incredible — three years in and it still looks brand new.",
    stars: 5,
  },
  {
    id: 4,
    name: "Linda Choi",
    project: "Garden Bed Installation",
    quote:
      "They transformed my bare front yard into a layered garden with year-round color. They even taught me how to maintain it myself. That kind of care and generosity is rare in this industry.",
    stars: 5,
  },
  {
    id: 5,
    name: "The Williamson Family",
    project: "Seasonal Clean-Up Program",
    quote:
      "Spring and fall clean-ups used to be a dreaded weekend project. Now Emerald handles it all — mulching, pruning, leaf removal, the works. Our yard has never looked this good, and we actually enjoy our weekends again.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="currentColor"
          className="text-emerald-400"
        >
          <path d="M7 1l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 10.27l-3.52 1.58.67-3.93L1.3 5.14l3.94-.57z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getCards = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return [];
    return Array.from(container.querySelectorAll<HTMLElement>("[data-index]"));
  }, []);

  const scrollTo = useCallback(
    (index: number) => {
      const container = scrollRef.current;
      const cards = getCards();
      if (!container || !cards[index]) return;

      const card = cards[index];
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const scrollLeft =
        card.offsetLeft -
        container.offsetLeft -
        containerRect.width / 2 +
        cardRect.width / 2;

      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    },
    [getCards]
  );

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const onScroll = () => {
      const cards = getCards();
      if (!cards.length) return;

      const containerCenter =
        container.scrollLeft + container.offsetWidth / 2;

      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(containerCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });

      setActiveIndex(closest);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [getCards]);

  return (
    <section className="py-24 md:py-32 bg-emerald-950">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          What Our Clients Say
        </h2>
        <p className="text-emerald-400/60 text-center max-w-lg mx-auto">
          Real stories from homeowners who trusted us with their outdoor spaces.
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-proximity scroll-smooth pb-4 no-scrollbar"
        style={{ paddingInline: "max(1.5rem, calc(50vw - 250px))" }}
      >
        {testimonials.map((t, i) => (
          <div
            key={t.id}
            data-index={i}
            className="flex-none w-[min(500px,85vw)] snap-center"
          >
            <div className="h-full bg-emerald-900/30 border border-emerald-800/30 rounded-2xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  className="text-emerald-700/40 mb-6"
                >
                  <path
                    d="M10.5 18.5C10.5 21.54 8.04 24 5 24V26C9.14 26 12.5 22.64 12.5 18.5V6H4V14H10.5V18.5ZM25.5 18.5C25.5 21.54 23.04 24 20 24V26C24.14 26 27.5 22.64 27.5 18.5V6H19V14H25.5V18.5Z"
                    fill="currentColor"
                  />
                </svg>
                <p className="text-emerald-200/70 leading-relaxed mb-8">
                  {t.quote}
                </p>
              </div>
              <div>
                <Stars count={t.stars} />
                <div className="mt-4">
                  <p className="text-sm font-medium text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-emerald-500/50 mt-0.5">
                    {t.project}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
          className="w-9 h-9 rounded-full border border-emerald-700/50 flex items-center justify-center text-emerald-500/60 hover:text-emerald-300 hover:border-emerald-600 transition-colors"
          aria-label="Previous"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M8.5 3L4.5 7L8.5 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 bg-emerald-400"
                  : "w-2 bg-emerald-700/50 hover:bg-emerald-600/50"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() =>
            scrollTo(Math.min(testimonials.length - 1, activeIndex + 1))
          }
          className="w-9 h-9 rounded-full border border-emerald-700/50 flex items-center justify-center text-emerald-500/60 hover:text-emerald-300 hover:border-emerald-600 transition-colors"
          aria-label="Next"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M5.5 3L9.5 7L5.5 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
