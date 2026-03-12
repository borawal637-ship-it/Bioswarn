import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import heroPoster from "@/assets/hero-farming-poster.jpg";
import heroVideo1 from "@/assets/hero-farming-video-1.mp4";
import heroVideo2 from "@/assets/hero-farming-video-2.mp4";

const easing = [0.25, 0.1, 0.25, 1] as const;
const videos = [heroVideo1, heroVideo2];

export default function Hero() {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentIndex = useRef(0);

  const handleVideoEnded = useCallback(() => {
    currentIndex.current = (currentIndex.current + 1) % videos.length;
    if (videoRef.current) {
      videoRef.current.src = videos[currentIndex.current];
      videoRef.current.play();
    }
  }, []);

  return (
    <section className="relative h-[90svh] w-full overflow-hidden bg-primary">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        poster={heroPoster}
        className="absolute inset-0 h-full w-full object-cover"
        onEnded={handleVideoEnded}
        src={heroVideo1}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easing }}
          className="max-w-4xl text-balance font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
          style={{ letterSpacing: "-0.03em" }}
        >
          {t.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: easing }}
          className="mt-6 max-w-2xl text-pretty font-body text-lg text-white/80 sm:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>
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
