/*
  Portfolio gallery — masonry grid of landscaping projects with a fullscreen
  overlay gallery. Same interactive pattern as Kayler but with emerald-dark
  color scheme and outdoor/garden imagery.
*/
"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";

const projects = [
  {
    id: 1,
    title: "Japanese Garden Retreat",
    src: "/hero.jpg",
    width: 800,
    height: 1000,
  },
  {
    id: 2,
    title: "Modern Backyard Patio",
    src: "/firepit.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 3,
    title: "Flower Garden Border",
    src: "/yardrenovation.jpg",
    width: 800,
    height: 900,
  },
  {
    id: 4,
    title: "Stone Walkway Design",
    src: "/stoneretainingwall.webp",
    width: 800,
    height: 600,
  },
  {
    id: 5,
    title: "Manicured Front Lawn",
    src: "/erosioncontrol.jpg",
    width: 800,
    height: 1000,
  },
  {
    id: 6,
    title: "Garden Water Feature",
    src: "/frenchdrain.jpg",
    width: 800,
    height: 900,
  },
  {
    id: 7,
    title: "Backyard Fire Pit Area",
    src: "/backyardirrigation.webp",
    width: 800,
    height: 800,
  },
  {
    id: 8,
    title: "Terraced Garden Beds",
    src: "/hero.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 9,
    title: "Ornamental Tree Planting",
    src: "/yardrenovation.jpg",
    width: 800,
    height: 1000,
  },
  {
    id: 10,
    title: "Outdoor Living Space",
    src: "/firepit.jpg",
    width: 800,
    height: 600,
  },
];

const expandedProjects = [
  ...projects,
  {
    id: 11,
    title: "Pergola with Climbing Vines",
    src: "/stoneretainingwall.webp",
    width: 800,
    height: 600,
  },
  {
    id: 12,
    title: "Rose Garden Path",
    src: "/erosioncontrol.jpg",
    width: 800,
    height: 1000,
  },
  {
    id: 13,
    title: "Poolside Landscaping",
    src: "/backyardirrigation.webp",
    width: 800,
    height: 600,
  },
  {
    id: 14,
    title: "Retaining Wall & Beds",
    src: "/frenchdrain.jpg",
    width: 800,
    height: 900,
  },
  {
    id: 15,
    title: "Zen Rock Garden",
    src: "/hero.jpg",
    width: 800,
    height: 800,
  },
  {
    id: 16,
    title: "Native Plant Meadow",
    src: "/yardrenovation.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 17,
    title: "Estate Entrance Landscaping",
    src: "/firepit.jpg",
    width: 800,
    height: 1000,
  },
  {
    id: 18,
    title: "Cottage Garden Design",
    src: "/erosioncontrol.jpg",
    width: 800,
    height: 600,
  },
  {
    id: 19,
    title: "Herb & Vegetable Garden",
    src: "/backyardirrigation.webp",
    width: 800,
    height: 900,
  },
  {
    id: 20,
    title: "Curved Lawn Edging",
    src: "/stoneretainingwall.webp",
    width: 800,
    height: 600,
  },
];

function GalleryCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div className="break-inside-avoid group relative overflow-hidden rounded-xl">
      <Image
        src={project.src}
        alt={project.title}
        width={project.width}
        height={project.height}
        className="w-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-emerald-950/0 group-hover:bg-emerald-950/40 transition-colors duration-300 flex items-end">
        <p className="text-white text-sm font-medium px-4 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.title}
        </p>
      </div>
    </div>
  );
}

function GalleryImage({
  project,
  aspect,
  sizes,
}: {
  project: (typeof expandedProjects)[number];
  aspect: string;
  sizes: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl ${aspect}`}
    >
      <Image
        src={project.src}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <p className="absolute bottom-4 left-5 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {project.title}
      </p>
    </div>
  );
}

function FullscreenGallery({
  onClose,
  closing,
}: {
  onClose: () => void;
  closing: boolean;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-emerald-950 ${
        closing ? "gallery-overlay-exit" : "gallery-overlay-enter"
      }`}
    >
      <div
        className={`sticky top-0 z-10 bg-emerald-950/90 backdrop-blur-md border-b border-emerald-800/40 ${
          closing ? "" : "gallery-content-enter"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-emerald-300">Our Portfolio</h2>
            <p className="text-xs text-emerald-500/60">
              {expandedProjects.length} Projects
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-emerald-800/50 hover:bg-emerald-700/50 flex items-center justify-center transition-colors"
            aria-label="Close gallery"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="text-emerald-300"
            >
              <path
                d="M1 1L13 13M13 1L1 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`overflow-y-auto h-[calc(100vh-64px)] no-scrollbar ${
          closing ? "" : "gallery-content-enter"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            {expandedProjects.slice(0, 2).map((p) => (
              <GalleryImage
                key={p.id}
                project={p}
                aspect="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ))}
          </div>

          <div className="gallery-img-reveal">
            <GalleryImage
              project={expandedProjects[2]}
              aspect="aspect-[21/9]"
              sizes="100vw"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 gallery-img-reveal">
            {expandedProjects.slice(3, 6).map((p) => (
              <GalleryImage
                key={p.id}
                project={p}
                aspect="aspect-square"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            <GalleryImage
              project={expandedProjects[6]}
              aspect="aspect-[3/4]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="grid grid-rows-2 gap-4">
              {expandedProjects.slice(7, 9).map((p) => (
                <GalleryImage
                  key={p.id}
                  project={p}
                  aspect=""
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ))}
            </div>
          </div>

          <div className="gallery-img-reveal">
            <GalleryImage
              project={expandedProjects[9]}
              aspect="aspect-[21/9]"
              sizes="100vw"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gallery-img-reveal">
            {expandedProjects.slice(10, 14).map((p) => (
              <GalleryImage
                key={p.id}
                project={p}
                aspect="aspect-[3/4]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 gallery-img-reveal">
            <div className="grid grid-rows-2 gap-4">
              {expandedProjects.slice(14, 16).map((p) => (
                <GalleryImage
                  key={p.id}
                  project={p}
                  aspect=""
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ))}
            </div>
            <GalleryImage
              project={expandedProjects[16]}
              aspect="aspect-[3/4]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 gallery-img-reveal">
            {expandedProjects.slice(17, 20).map((p) => (
              <GalleryImage
                key={p.id}
                project={p}
                aspect="aspect-square"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [closing, setClosing] = useState(false);
  const closingTimer = useRef<ReturnType<typeof setTimeout>>(null);

  const handleClose = useCallback(() => {
    setClosing(true);
    closingTimer.current = setTimeout(() => {
      setExpanded(false);
      setClosing(false);
    }, 350);
  }, []);

  useEffect(() => {
    return () => {
      if (closingTimer.current) clearTimeout(closingTimer.current);
    };
  }, []);

  return (
    <>
      <section id="portfolio" className="py-24 md:py-32 px-4 md:px-6 bg-emerald-900/20">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
            Our Portfolio
          </h2>
          <p className="text-emerald-400/60 text-center max-w-lg mx-auto mb-16">
            A selection of landscapes and outdoor spaces we&apos;ve brought to life.
          </p>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {projects.map((project) => (
              <GalleryCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-20">
            <button
              onClick={() => setExpanded(true)}
              className="group relative w-full overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="grid grid-cols-4 h-48 md:h-64">
                {expandedProjects.slice(10, 14).map((p) => (
                  <div key={p.id} className="relative overflow-hidden">
                    <Image
                      src={p.src}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="25vw"
                    />
                  </div>
                ))}
              </div>

              <div className="absolute inset-0 bg-emerald-950/60 group-hover:bg-emerald-950/50 transition-colors duration-500" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="text-emerald-400/60 text-xs font-medium uppercase tracking-[0.2em]">
                  {expandedProjects.length} Projects
                </span>
                <span className="text-white text-2xl md:text-3xl font-light tracking-tight">
                  View the Full Portfolio
                </span>
                <div className="mt-2 flex items-center gap-2 text-emerald-300/80 group-hover:text-emerald-300 transition-colors">
                  <span className="text-sm font-medium">Explore</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3 9H15M15 9L10 4M15 9L10 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {expanded && (
        <FullscreenGallery onClose={handleClose} closing={closing} />
      )}
    </>
  );
}
