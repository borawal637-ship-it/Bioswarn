import { useI18n } from "@/lib/i18n";
import { Target, Leaf, CalendarDays, Sparkles, Lightbulb, Handshake, Award } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const valueItems = [
  {
    icon: Leaf,
    titleEn: "Sustainability",
    titleHi: "स्थिरता",
    descEn: "Eco-friendly formulations designed for long-term soil health and biodiversity.",
    descHi: "दीर्घकालिक मृदा स्वास्थ्य और जैव-विविधता के लिए पर्यावरण-अनुकूल फॉर्मुलेशन।",
  },
  {
    icon: Lightbulb,
    titleEn: "Innovation",
    titleHi: "नवाचार",
    descEn: "Continuous R&D to improve nutrient efficiency with modern amino-mineral science.",
    descHi: "आधुनिक अमीनो-मिनरल विज्ञान से पोषक दक्षता बढ़ाने हेतु सतत अनुसंधान।",
  },
  {
    icon: Handshake,
    titleEn: "Farmer First",
    titleHi: "किसान प्रथम",
    descEn: "Field-ready solutions focused on crop performance, affordability, and trust.",
    descHi: "फसल प्रदर्शन, वहनीयता और भरोसे पर केंद्रित फील्ड-रेडी समाधान।",
  },
  {
    icon: Award,
    titleEn: "Quality",
    titleHi: "गुणवत्ता",
    descEn: "Reliable, tested formulations backed by technical validation and clean inputs.",
    descHi: "तकनीकी सत्यापन और शुद्ध इनपुट से समर्थित विश्वसनीय, परीक्षित फॉर्मुलेशन।",
  },
];

const timeline = [
  { year: "2022", detail: "Technology R&D began with Proof of Concept support under H.P. Chief Minister Start-Up Scheme (₹3 Lakh)." },
  { year: "2023", detail: "Technical validation at IIT Mandi under NIDHI PRAYAS Scheme (₹4 Lakh) for lab validation." },
  { year: "2024", detail: "Pre-seed support from Ministry of Agriculture & Farmers Welfare under RKVY-RAFTAAR (₹5 Lakh)." },
  { year: "2026", detail: "Seed funding under RKVY-RAFTAAR (₹25 Lakh) for full-market commercialization scale-up." },
];

export default function About() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const quickStats = [
    {
      label: isHi ? "स्थापना" : "Founded",
      value: "2024",
    },
    {
      label: isHi ? "फोकस" : "Focus",
      value: isHi ? "अमीनो-ऑर्गेनिक" : "Amino-Organic",
    },
    {
      label: isHi ? "स्थान" : "Base",
      value: isHi ? "पालमपुर, HP" : "Palampur, HP",
    },
  ];

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50/50 to-[#f5fcfa] px-6 py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -left-20 top-8 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-teal-200/35 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl text-center">
          <span className="inline-flex rounded-full border border-emerald-200 bg-white/85 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
            {isHi ? "हमारी कहानी" : "Our Story"}
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            {isHi ? "BioSwarn के बारे में" : "About BioSwarn"}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {isHi
              ? "परंपरागत जैविक ज्ञान और आधुनिक एग्री-टेक अनुसंधान के संगम से, BioSwarn मिट्टी, फसल और किसान समृद्धि के लिए टिकाऊ समाधान तैयार करता है।"
              : "Blending traditional organic wisdom with modern agri-tech science, BioSwarn builds sustainable solutions for healthier soil, resilient crops, and farmer prosperity."}
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {quickStats.map((item) => (
              <div key={item.label} className="rounded-xl border border-emerald-100 bg-white/90 px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
          <div className="group h-full min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:min-h-[420px]">
            <img
              src="/imgg.jpeg"
              alt="BioSwarn product showcase"
              className="h-full w-full object-contain bg-slate-50 p-2 transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>

          <div className="flex h-full flex-col justify-center rounded-2xl border border-slate-200 bg-white p-7 shadow-md md:p-8">
            <span className="inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {isHi ? "कंपनी प्रोफ़ाइल" : "Company Profile"}
            </span>
            <h2 className="text-3xl font-semibold text-slate-900">{isHi ? "कंपनी परिचय" : "Who We Are"}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {isHi
                ? "BioSwarn ऑर्गेनिक अमीनो-आधारित उर्वरकों का विशेष निर्माता है। प्राकृतिक रॉक मिनरल्स, जैविक बाइंडर्स और वैज्ञानिक फॉर्मुलेशन के माध्यम से हम त्वरित पोषक उपलब्धता के साथ दीर्घकालिक मृदा स्वास्थ्य पर काम करते हैं।"
                : "BioSwarn is a specialized manufacturer of organic amino-based fertilizers. Using natural rock minerals, organic binders, and science-backed formulations, we deliver quick nutrient availability with long-term soil health impact."}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {isHi
                ? "हमारा उद्देश्य है—किसानों को उच्च गुणवत्ता, लागत-प्रभावी और टिकाऊ इनपुट देना, ताकि उपज, गुणवत्ता और आय तीनों में स्थायी सुधार हो।"
                : "Our goal is to provide farmers with high-quality, cost-effective, and sustainable inputs that improve yield, quality, and long-term income resilience."}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#f3fbf9] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-semibold text-slate-900">{isHi ? "मिशन और विजन" : "Mission & Vision"}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-7 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">{isHi ? "मिशन" : "Mission"}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {isHi
                  ? "रासायनिक निर्भरता घटाकर, प्राकृतिक और विज्ञान-समर्थित अमीनो-मिनरल समाधान से मिट्टी की उर्वरता, फसल स्वास्थ्य और किसान समृद्धि को बढ़ाना।"
                  : "To reduce chemical dependency and improve soil fertility, crop resilience, and farmer prosperity through natural, science-backed amino-mineral solutions."}
              </p>
            </article>

            <article className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-7 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">{isHi ? "विजन" : "Vision"}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {isHi
                  ? "BioSwarn को सतत कृषि पोषण में एक विश्वसनीय वैश्विक ब्रांड बनाना, जहाँ हर खेत स्वस्थ मिट्टी, सुरक्षित पोषण और बेहतर भविष्य की पहचान बने।"
                  : "To build BioSwarn as a trusted global brand in sustainable crop nutrition, where every farm reflects healthy soil, safer food systems, and a greener future."}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-semibold text-slate-900">{isHi ? "मुख्य मूल्य" : "Core Values"}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueItems.map((item) => (
              <article key={item.titleEn} className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 shadow-sm">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{isHi ? item.titleHi : item.titleEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{isHi ? item.descHi : item.descEn}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="bg-[#f3fbf9] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md md:p-8">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
              <CalendarDays className="h-6 w-6 text-emerald-700" />
              {isHi ? "कंपनी यात्रा" : "Company Journey"}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {timeline.map((item) => (
                <article key={item.year} className="rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:border-emerald-200 hover:bg-emerald-50/30">
                  <p className="text-sm font-bold text-emerald-700">{item.year}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{isHi ? "कंपनी पता" : "Company Address"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              P.O Bhagotla, Tehsil – Palampur, District – Kangra, Himachal Pradesh, India, 176059.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
