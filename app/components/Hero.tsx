/*
  Full-viewport hero with lush landscape imagery.
  Dark overlay with emerald gradient, company name, tagline, and CTA.
*/
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="Lush green garden landscape"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/70 via-emerald-950/40 to-emerald-950/80" />

      <div className="relative z-10 text-center px-6">
        <p className="text-emerald-400 text-sm font-medium uppercase tracking-[0.25em] mb-6">
          Landscaping & Lawn Care
        </p>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4 text-white">
          Emerald Landscaping
        </h1>
        <p className="text-lg md:text-xl font-light text-emerald-200/80 max-w-xl mx-auto mb-10">
          Where your outdoor vision takes root.
        </p>
        <a
          href="#contact"
          className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-8 py-3.5 rounded-full transition-colors"
        >
          Get a Free Estimate
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-8 border-2 border-emerald-400/50 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-emerald-400/70 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
