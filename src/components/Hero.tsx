import { motion } from "framer-motion";
import heroTea from "@/assets/hero-tea.jpg";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <motion.img
        src={heroTea}
        alt=""
        aria-hidden
        width={1920}
        height={1280}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark forest overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.135 0.045 148/0.3) 0%, oklch(0.135 0.045 148/0.65) 50%, oklch(0.135 0.045 148/0.96) 100%)",
        }}
      />

      {/* Thin gold rule — the signature accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="absolute top-[calc(50%-120px)] left-1/2 h-px w-24 -translate-x-1/2 bg-tea-gold"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6 font-body text-xs font-medium uppercase tracking-[0.45em] text-tea-gold"
        >
          Guwahati &nbsp;·&nbsp; Assam &nbsp;·&nbsp; India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light leading-[0.88] text-parchment"
          style={{ fontSize: "clamp(5rem, 16vw, 13rem)" }}
        >
          Tea<br />
          <span className="italic text-tea-gold">Junction</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mx-auto mt-8 max-w-sm font-body text-base font-light tracking-wide text-parchment/70 sm:text-lg"
        >
          Guwahati's Favourite Tea Destination
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-10"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-3 rounded-full border border-parchment/30 px-8 py-3.5 font-body text-sm font-medium text-parchment/90 backdrop-blur-sm transition-all duration-300 hover:border-tea-gold hover:text-tea-gold"
          >
            Discover More
            <span className="text-tea-gold">↓</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-11 w-7 items-start justify-center rounded-full border border-parchment/25 p-2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-tea-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
