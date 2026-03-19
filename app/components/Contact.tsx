/*
  Contact form with emerald dark theme. Card with glass-morphism effect.
  Pure visual demo — no backend wired up.
*/
"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-emerald-900/20">
      <div className="max-w-5xl mx-auto bg-emerald-900/40 border border-emerald-800/40 rounded-2xl p-8 md:p-14 backdrop-blur-sm">
        {submitted ? (
          <div className="text-center py-20">
            <div className="w-14 h-14 rounded-full bg-emerald-600 flex items-center justify-center mx-auto mb-6">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white"
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium mb-2 text-white">Message Sent</h3>
            <p className="text-emerald-400/60 text-sm">
              We&apos;ll be in touch within 24 hours.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
            <div className="md:col-span-2 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4 text-white">
                  Get Your Free Estimate
                </h2>
                <p className="text-emerald-300/50 leading-relaxed mb-8">
                  Tell us about your property and vision. We&apos;ll schedule a
                  walkthrough and provide a detailed quote — no obligation.
                </p>
              </div>
              <div className="hidden md:block space-y-4 text-sm text-emerald-400/40">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-400/60 mb-1">
                    Call Us
                  </p>
                  <p>(555) 867-5309</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-400/60 mb-1">
                    Email
                  </p>
                  <p>hello@emeraldlandscaping.com</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-400/60 mb-1">
                    Office
                  </p>
                  <p>742 Greenway Drive</p>
                  <p>Maplewood, ST 54321</p>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="md:col-span-3 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white placeholder-emerald-700/60 focus:border-emerald-400 focus:ring-0 transition-colors outline-none"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white placeholder-emerald-700/60 focus:border-emerald-400 focus:ring-0 transition-colors outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white placeholder-emerald-700/60 focus:border-emerald-400 focus:ring-0 transition-colors outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white placeholder-emerald-700/60 focus:border-emerald-400 focus:ring-0 transition-colors outline-none"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceType"
                  className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                >
                  Service Type
                </label>
                <select
                  id="serviceType"
                  className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white focus:border-emerald-400 focus:ring-0 transition-colors outline-none appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-emerald-950 text-emerald-500">
                    Select a service
                  </option>
                  <option value="design" className="bg-emerald-950">Landscape Design</option>
                  <option value="lawn" className="bg-emerald-950">Lawn Care & Maintenance</option>
                  <option value="hardscape" className="bg-emerald-950">Hardscaping</option>
                  <option value="seasonal" className="bg-emerald-950">Seasonal Clean-Up</option>
                  <option value="irrigation" className="bg-emerald-950">Irrigation & Drainage</option>
                  <option value="other" className="bg-emerald-950">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-emerald-400/60 uppercase tracking-wider mb-2"
                >
                  Tell Us About Your Property
                </label>
                <textarea
                  id="message"
                  rows={3}
                  required
                  className="w-full border-0 border-b border-emerald-700/40 bg-transparent py-2.5 text-white placeholder-emerald-700/60 focus:border-emerald-400 focus:ring-0 transition-colors outline-none resize-none"
                  placeholder="Property size, current state, your vision..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white text-sm font-medium py-3.5 rounded-full hover:bg-emerald-500 active:scale-[0.98] transition-all"
                >
                  Request Free Estimate
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
