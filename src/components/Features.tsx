import { Reveal } from "@/components/Reveal";

const features = [
  {
    icon: "🍵",
    title: "Assam Teas",
    text: "Sourced from the finest gardens of Assam, brewed to perfection every single time.",
  },
  {
    icon: "☕",
    title: "Artisan Brews",
    text: "From masala chai to cold brew, each cup crafted with skill and heart.",
  },
  {
    icon: "🫙",
    title: "Local Flavours",
    text: "Authentic Assamese snacks and bites to complement every cup.",
  },
];

export function Features() {
  return (
    <section
      className="py-24 md:py-32"
      style={{ background: "var(--color-forest)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="divider-gold mx-auto mb-5 block" />
          <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-tea-gold">
            What We Offer
          </p>
          <h2 className="mt-4 font-display text-5xl font-light text-parchment md:text-6xl">
            Crafted With <em className="font-medium text-tea-gold">Care</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.12}>
              <div
                className="group h-full rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1"
                style={{
                  background: "oklch(0.19 0.05 148)",
                  border: "1px solid oklch(0.22 0.055 148)",
                }}
              >
                <div className="mb-6 text-4xl">{f.icon}</div>
                <h3 className="font-display text-2xl font-medium text-parchment">{f.title}</h3>
                <p className="mt-3 font-body leading-relaxed text-sage/80">{f.text}</p>
                <div className="mt-6 h-px w-8 bg-tea-gold/50 transition-all duration-500 group-hover:w-16 group-hover:bg-tea-gold" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
