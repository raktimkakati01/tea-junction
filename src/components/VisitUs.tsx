import { Reveal } from "@/components/Reveal";

const contacts = [
  { label: "Address", value: "Guwahati, Assam, India", icon: "📍" },
  { label: "Hours", value: "Daily · 7:00 AM – 10:00 PM", icon: "⏰" },
  { label: "Phone", value: "+91 XXXXX XXXXX", icon: "📞" },
];

export function VisitUs() {
  return (
    <section id="visit" className="bg-parchment py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="divider-gold mx-auto mb-5 block" />
          <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-tea-gold">
            Visit Us
          </p>
          <h2 className="mt-4 font-display text-5xl font-light text-forest md:text-6xl">
            Come Say <em className="font-medium text-tea-gold">Hello</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-2">
          {/* Contact info — forest bg panel */}
          <Reveal>
            <div
              className="h-full rounded-2xl p-8 md:p-10"
              style={{ background: "var(--color-forest)" }}
            >
              <p className="font-display text-3xl font-light italic text-parchment/90 mb-8">
                Find your way to us
              </p>
              <div className="space-y-6">
                {contacts.map((c, i) => (
                  <div
                    key={c.label}
                    className="flex items-start gap-5 pb-6"
                    style={{
                      borderBottom: i < contacts.length - 1 ? "1px solid oklch(0.22 0.055 148)" : "none",
                    }}
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                      style={{ background: "oklch(0.22 0.055 148)" }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-tea-gold">
                        {c.label}
                      </p>
                      <p className="mt-1.5 font-display text-xl font-light text-parchment">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)] h-full min-h-[400px]">
              <iframe
                title="Tea Junction location on Google Maps"
                src="https://maps.google.com/maps?q=Tea+Junction,+Guwahati,+Assam&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
