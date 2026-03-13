import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import heroVideo from "@/assets/hero-farming-video-2.mp4";
import { Link } from "react-router-dom";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function Hero() {
  const { t, language } = useI18n();
  const isHi = language === "hi";

  return (
    <section className="relative min-h-[96svh] w-full overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/60 to-black/75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(16,185,129,0.24),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.16),transparent_35%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easing }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          <span className="text-xs font-semibold uppercase tracking-wide text-white/90">
            {isHi ? "प्रमाणित ऑर्गेनिक समाधान" : "Certified Organic Solutions"}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easing }}
          className="max-w-5xl text-balance font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
          style={{ letterSpacing: "-0.03em" }}
        >
          {t.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easing }}
          className="mt-6 max-w-3xl text-pretty font-body text-base leading-relaxed text-white/85 sm:text-lg md:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: easing }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/products"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
          >
            {isHi ? "उत्पाद देखें" : "Explore Products"}
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20"
          >
            {isHi ? "संपर्क करें" : "Contact Us"}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: easing }}
          className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {[
            { value: "100%", label: isHi ? "ऑर्गेनिक फोकस" : "Organic Focus" },
            { value: "24x7", label: isHi ? "सपोर्ट" : "Support" },
            { value: "Trusted", label: isHi ? "विश्वसनीय गुणवत्ता" : "Quality Assurance" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/25 bg-white/10 px-5 py-4 backdrop-blur-md"
            >
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="text-xs text-white/80">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-body text-xs font-medium uppercase tracking-widest text-white/60">
          {t.hero.scroll}
        </span>
        <div className="relative h-12 w-[1px] overflow-hidden bg-white/20">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: easing }}
            className="absolute inset-0 h-full w-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
