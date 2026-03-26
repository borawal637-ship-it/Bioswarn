import { useI18n } from "@/lib/i18n";
import heroVideo from "@/assets/hero-farming-video-2.mp4";
import { Link } from "react-router-dom";

export default function Hero() {
  const { t, language } = useI18n();
  const isHi = language === "hi";

  return (
    <section className="relative min-h-[84svh] w-full overflow-hidden pt-[86px]">
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-950/55" />

      <div className="relative z-10 mx-auto flex min-h-[84svh] max-w-6xl flex-col items-center justify-center px-6 text-center text-white">
        <p className="mb-4 text-sm font-medium uppercase tracking-wide">
          {isHi ? "प्रमाणित ऑर्गेनिक समाधान" : "Certified Organic Solutions"}
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold sm:text-5xl md:text-6xl">
          {t.hero.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/products"
            className="rounded-md bg-[#1f7668] px-6 py-2.5 text-sm font-semibold text-white"
          >
            {isHi ? "उत्पाद देखें" : "Explore Products"}
          </Link>
          <Link
            to="/contact"
            className="rounded-md border border-white px-6 py-2.5 text-sm font-semibold text-white"
          >
            {isHi ? "संपर्क करें" : "Contact Us"}
          </Link>
        </div>

        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { value: "100%", label: isHi ? "ऑर्गेनिक फोकस" : "Organic Focus" },
            { value: "24x7", label: isHi ? "सपोर्ट" : "Support" },
            { value: "Trusted", label: isHi ? "विश्वसनीय गुणवत्ता" : "Quality Assurance" },
          ].map((item) => (
            <div key={item.label} className="rounded-md border border-white/40 bg-slate-900/25 px-4 py-3">
              <div className="text-2xl font-semibold text-white">{item.value}</div>
              <div className="text-xs text-white/90">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
