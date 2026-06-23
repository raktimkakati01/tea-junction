import { motion } from "framer-motion";

export function QuoteBanner() {
  return (
    <section
      className="relative overflow-hidden py-28 md:py-40"
      style={{ background: "var(--color-forest)" }}
    >
      {/* Background texture — large ghost letters */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span
          className="select-none font-display font-light text-parchment/[0.03] leading-none"
          style={{ fontSize: "clamp(8rem, 28vw, 22rem)" }}
        >
          TEA
        </span>
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ transformOrigin: "center" }}
          className="mx-auto mb-8 h-px w-16 bg-tea-gold"
        />

        <motion.blockquote
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light italic leading-tight text-parchment"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 4rem)" }}
        >
          "Tea is a cup of life."
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 font-body text-xs font-medium uppercase tracking-[0.4em] text-tea-gold"
        >
          — Frances Hardinge
        </motion.p>
      </div>
    </section>
  );
}
