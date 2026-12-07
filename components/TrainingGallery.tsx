"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export type TrainingPhoto = {
  src: string;
  title: string;
  alt: string;
};

export default function TrainingGallery({
  photos,
  organization,
}: {
  photos: TrainingPhoto[];
  organization: string;
}) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );

  // Clavier + blocage du défilement quand la lightbox est ouverte
  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, close, prev, next]);

  return (
    <>
      {/* GRILLE */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(index)}
            className="gallery-card gallery-reveal group block text-left"
            style={{ animationDelay: `${index * 180}ms` }}
            aria-label={`Agrandir : ${photo.title}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#102638]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="gallery-image object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071522]/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <p className="text-xs font-medium text-white">{photo.title}</p>
                <p className="mt-1 text-[10px] text-emerald-300">
                  {organization} · 0{index + 1}
                </p>
              </div>

              <div className="absolute right-2 top-2 rounded-full bg-black/40 px-2 py-1 text-xs text-white">
                ⤢
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* LIGHTBOX */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040b12]/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          {/* Fermer */}
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm text-white transition hover:border-emerald-400 hover:text-emerald-300"
          >
            ✕ Fermer
          </button>

          {/* Précédent */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Photo précédente"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-lg text-white transition hover:border-emerald-400 hover:text-emerald-300"
            >
              ‹
            </button>
          )}

          {/* Image */}
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Suivant */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Photo suivante"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 px-4 py-3 text-lg text-white transition hover:border-emerald-400 hover:text-emerald-300"
            >
              ›
            </button>
          )}

          {/* Légende */}
          <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-slate-300">
            {photos[active].title} · {active + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}