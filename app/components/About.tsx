/*
  About section — company story with centered layout on dark emerald background.
*/
export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-emerald-900/40">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-6 text-white">
          About Emerald Landscaping
        </h2>
        <p className="text-emerald-300/60 text-lg leading-relaxed mb-6">
          For over 15 years, Emerald Landscaping has been transforming outdoor
          spaces across the region. What started as a two-person mowing crew has
          grown into a full-service landscaping company with a team of designers,
          horticulturists, and craftsmen who share one thing in common — a deep
          respect for the land.
        </p>
        <p className="text-emerald-300/60 text-lg leading-relaxed">
          We believe every property tells a story, and the landscape should be
          its most compelling chapter. Whether it&apos;s a quiet backyard retreat or a
          sprawling commercial property, we bring the same level of care,
          creativity, and attention to detail to every project.
        </p>
      </div>
    </section>
  );
}
