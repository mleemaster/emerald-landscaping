/*
  Footer with contact info, seasonal hours, and copyright.
  Deep dark green background with emerald accents.
*/
export default function Footer() {
  return (
    <footer className="bg-emerald-950 border-t border-emerald-800/30 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-emerald-300">Emerald Landscaping</h3>
          <p className="text-emerald-400/40 text-sm leading-relaxed">
            Professional landscaping, lawn care, and outdoor living design
            for residential and commercial properties.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-500/50 mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-emerald-300/50">
            <li>(555) 867-5309</li>
            <li>hello@emeraldlandscaping.com</li>
            <li>742 Greenway Drive</li>
            <li>Maplewood, ST 54321</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-500/50 mb-4">
            Hours
          </h4>
          <ul className="space-y-2 text-sm text-emerald-300/50">
            <li>Mon – Fri: 7:00 AM – 6:00 PM</li>
            <li>Sat: 8:00 AM – 2:00 PM</li>
            <li>Sun: Closed</li>
          </ul>
          <p className="text-xs text-emerald-600/40 mt-3">
            * Winter hours may vary. Emergency storm cleanup available 24/7.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-emerald-800/30 text-center text-emerald-600/40 text-xs">
        &copy; {new Date().getFullYear()} Emerald Landscaping. All rights
        reserved.
      </div>
    </footer>
  );
}
