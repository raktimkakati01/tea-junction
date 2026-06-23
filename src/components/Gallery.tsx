import { Reveal } from "@/components/Reveal";

const photos = [
  {
    src: "https://itin-dev.wanderlogstatic.com/freeImage/QeFGVjGcQVymy7jhVtOLnYdJQcRmxWs1",
    alt: "Tea Junction interior",
    span: "md:row-span-2",
  },
  {
    src: "https://itin-dev.wanderlogstatic.com/freeImage/KZYHS0VLYinZETu12CIu1uoFmWbnYBbz",
    alt: "Fresh brewed tea",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1646294567230-b56cb0cd1f5b?w=800&q=80",
    alt: "Kulhad chai",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1636920272028-c27f1ae474c3?w=800&q=80",
    alt: "Masala chai with spices",
    span: "md:row-span-2",
  },
  {
    src: "https://itin-dev.wanderlogstatic.com/freeImage/C1pdVlw2sA6pwiPiuMJZZxsSoN80TvhY",
    alt: "Meals and Memories",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1625033405953-f20401c7d848?w=800&q=80",
    alt: "Clay cup masala chai",
    span: "",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-parchment py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="divider-gold mx-auto mb-5 block" />
          <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-tea-gold">
            Gallery
          </p>
          <h2 className="mt-4 font-display text-5xl font-light text-forest md:text-6xl">
            Moments in <em className="font-medium text-tea-gold">a Cup</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[260px]">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className={`group relative ${p.span}`}>
              {/* Film-border frame */}
              <div
                className="relative h-full w-full overflow-hidden shadow-[var(--shadow-soft)] transition-all duration-500 hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1"
                style={{
                  borderRadius: "4px",
                  outline: "3px solid oklch(0.88 0.02 88)",
                  outlineOffset: "3px",
                }}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest/80 via-forest/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="p-5 font-display text-lg italic text-parchment">{p.alt}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
