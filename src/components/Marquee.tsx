const TEAS = [
  "Assam CTC", "Darjeeling First Flush", "Kulhad Chai", "Masala Chai",
  "Cold Brew", "Lemon Tea", "Second Flush", "Ginger Chai", "Green Tea", "Milk Tea",
];

const strip = TEAS.map((t) => `${t}  ·  `).join("") + " ";

export function Marquee() {
  return (
    <div
      className="overflow-hidden py-3.5"
      style={{ background: "var(--color-tea-gold)" }}
      aria-hidden
    >
      <div className="marquee-track select-none">
        {[0, 1].map((i) => (
          <span key={i} className="font-display text-sm italic font-medium text-white/90 whitespace-nowrap pr-0">
            {strip}{strip}
          </span>
        ))}
      </div>
    </div>
  );
}
