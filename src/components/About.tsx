import { Reveal } from "@/components/Reveal";

const stats = [
  { value: "7", label: "Tables" },
  { value: "100%", label: "Assam Tea" },
  { value: "Daily", label: "Open" },
];

export function About() {
  return (
    <section id="about" className="bg-parchment py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">

        {/* Image column */}
        <Reveal>
          <div className="relative">
            {/* Gold vertical accent line */}
            <div className="absolute -left-4 top-8 bottom-8 w-0.5 bg-tea-gold" />
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)]">
              <img
                src="https://itin-dev.wanderlogstatic.com/freeImage/QeFGVjGcQVymy7jhVtOLnYdJQcRmxWs1"
                alt="Tea Junction interior"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Est. badge */}
            <div
              className="absolute -bottom-5 -right-3 flex h-28 w-28 flex-col items-center justify-center rounded-full text-center shadow-[var(--shadow-elegant)] sm:-right-5"
              style={{ background: "var(--color-forest)" }}
            >
              <span className="font-display text-xs italic leading-tight text-sage">Est. in</span>
              <span className="font-display text-base font-semibold leading-tight text-parchment">Guwahati</span>
            </div>
          </div>
        </Reveal>

        {/* Text column */}
        <div>
          <Reveal>
            <span className="divider-gold mb-5 block" />
            <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-tea-gold">
              Our Story
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight text-forest md:text-6xl">
              More Than<br />
              <em className="font-medium text-tea-gold">Just Tea</em>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-7 font-body text-lg leading-relaxed text-forest/65">
              Nestled in the heart of Guwahati, Tea Junction is a warm haven inspired by Assam's
              legendary tea culture. We source the finest leaves from local gardens and brew them with
              love.
            </p>
            <p className="mt-4 font-body text-lg leading-relaxed text-forest/65">
              Every cup is a moment. Every visit, a memory. Come experience the true taste of Assam.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-forest/10 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl font-semibold text-tea-gold md:text-5xl">{s.value}</p>
                  <p className="mt-1 font-body text-xs uppercase tracking-widest text-forest/50">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
