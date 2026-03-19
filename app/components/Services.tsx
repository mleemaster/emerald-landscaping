/*
  Services grid — four core offerings displayed as cards with icons,
  set against the dark emerald background with subtle border accents.
*/
const services = [
  {
    title: "Landscape Design",
    description:
      "Custom garden plans tailored to your property, climate, and lifestyle. From concept sketches to fully realized outdoor living spaces.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-emerald-400">
        <path d="M14 3C14 3 6 10 6 16a8 8 0 0016 0c0-6-8-13-8-13z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 27V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 20c2-2 4-1.5 4-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 18c-2-1-4 0-4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Lawn Care & Maintenance",
    description:
      "Weekly mowing, fertilization, aeration, and weed control programs that keep your lawn thick, green, and healthy year-round.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-emerald-400">
        <path d="M4 24h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 24V14l6-10 6 10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 24v-6h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Hardscaping",
    description:
      "Patios, retaining walls, walkways, and fire pits built with premium materials. Functional outdoor spaces that last decades.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-emerald-400">
        <rect x="3" y="14" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="15" y="14" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="9" y="4" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "Seasonal Clean-Up",
    description:
      "Spring prep and fall clean-up services including leaf removal, mulching, pruning, and garden bed preparation for every season.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-emerald-400">
        <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.1 2.1M19.7 19.7l2.1 2.1M6.2 21.8l2.1-2.1M19.7 8.3l2.1-2.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          What We Do
        </h2>
        <p className="text-emerald-400/60 text-center max-w-lg mx-auto mb-16">
          Full-service landscaping from first sketch to ongoing care.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-emerald-900/30 border border-emerald-800/40 rounded-2xl p-8 hover:bg-emerald-900/50 hover:border-emerald-700/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-800/40 flex items-center justify-center mb-6 group-hover:bg-emerald-700/40 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-medium text-white mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-emerald-300/50 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
