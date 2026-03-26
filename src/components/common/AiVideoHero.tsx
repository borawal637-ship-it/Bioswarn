import heroVideo from "@/assets/hero-farming-video-2.mp4";

interface AiVideoHeroProps {
  title: string;
  subtitle: string;
}

export default function AiVideoHero({ title, subtitle }: AiVideoHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-slate-950/55" />

      <div className="relative mx-auto flex min-h-[34svh] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center text-white">
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm text-white/85 sm:text-base">{subtitle}</p>
      </div>
    </section>
  );
}
