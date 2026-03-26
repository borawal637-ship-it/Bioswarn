import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { ChevronDown, ChevronUp, Linkedin, Mail } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const teamMembers = [
  {
    nameEn: "Sumeet Singh",
    nameHi: "सुमीत सिंह",
    roleEn: "Founder & Chief Technology Officer (CTO)",
    roleHi: "संस्थापक और मुख्य प्रौद्योगिकी अधिकारी (CTO)",
    descEn:
      "A tech-driven entrepreneur pioneering waste-to-wealth innovations and next-generation organic inputs for sustainable agriculture. He leads research, optimization, and scale-up of amino-based fertilizer technologies to deliver scientifically proven solutions that enhance soil vitality, crop productivity, and environmental resilience.",
    descHi:
      "टेक-ड्रिवन उद्यमी, जो टिकाऊ कृषि के लिए वेस्ट-टू-वेल्थ नवाचार और अगली पीढ़ी के ऑर्गेनिक इनपुट विकसित करते हैं। वे अमीनो-आधारित उर्वरक तकनीकों के अनुसंधान, अनुकूलन और स्केल-अप का नेतृत्व करते हैं, जिससे मिट्टी की सेहत, फसल उत्पादकता और पर्यावरणीय स्थिरता बेहतर होती है।",
    email: "2311sumeet@gmail.com",
  },
  {
    nameEn: "Swarna Devi",
    nameHi: "स्वर्णा देवी",
    roleEn: "Founder (Human Resource & Supply Chain)",
    roleHi: "संस्थापक (मानव संसाधन और सप्लाई चेन)",
    descEn:
      "A dynamic operations leader driving human resource excellence, grassroots sourcing, and efficient supply chain systems. She empowers rural communities by mobilizing local workforce and streamlining resource networks, fostering inclusive livelihoods and sustainable operational growth.",
    descHi:
      "एक गतिशील संचालन विशेषज्ञ, जो मानव संसाधन उत्कृष्टता, जमीनी स्तर की सोर्सिंग और प्रभावी सप्लाई चेन सिस्टम को आगे बढ़ाती हैं। वे स्थानीय कार्यबल को संगठित कर और संसाधन नेटवर्क को व्यवस्थित कर समावेशी आजीविका और सतत संचालन वृद्धि को मजबूत बनाती हैं।",
    email: "15swarnadevi@gmail.com",
  },
  {
    nameEn: "Vineet Kumar Choudhary",
    nameHi: "विनीत कुमार चौधरी",
    roleEn: "Research & Development (Product Optimization)",
    roleHi: "अनुसंधान एवं विकास (प्रोडक्ट ऑप्टिमाइज़ेशन)",
    descEn:
      "A passionate R&D professional focused on innovative product formulation, field validation, and performance enhancement of organic agri-inputs. He drives nutrient optimization, scientific trials, and quality excellence for continuous innovation and data-driven advancement of BioSwarn solutions.",
    descHi:
      "एक समर्पित R&D प्रोफेशनल, जो नवाचारपूर्ण उत्पाद फॉर्मुलेशन, फील्ड वैलिडेशन और ऑर्गेनिक एग्री-इनपुट्स की प्रदर्शन वृद्धि पर काम करते हैं। वे न्यूट्रिएंट ऑप्टिमाइज़ेशन, वैज्ञानिक परीक्षण और गुणवत्ता उत्कृष्टता के माध्यम से BioSwarn समाधानों में निरंतर और डेटा-आधारित प्रगति सुनिश्चित करते हैं।",
    email: "vineetchoudhary171@gmail.com",
  },
  {
    nameEn: "Kuldeep Sandhu",
    nameHi: "कुलदीप संधू",
    roleEn: "Financial Advisor & Funding Strategy",
    roleHi: "वित्तीय सलाहकार एवं फंडिंग रणनीति",
    descEn:
      "A strategic finance expert steering investment planning, funding acquisition, and smart capital structuring to fuel business growth. He enables scalable models, cost efficiency, and long-term financial sustainability, strengthening BioSwarn’s expansion and market impact.",
    descHi:
      "एक रणनीतिक वित्त विशेषज्ञ, जो निवेश योजना, फंडिंग अधिग्रहण और स्मार्ट कैपिटल स्ट्रक्चरिंग के माध्यम से व्यवसाय वृद्धि को गति देते हैं। वे स्केलेबल मॉडल, लागत दक्षता और दीर्घकालिक वित्तीय स्थिरता सुनिश्चित कर BioSwarn के विस्तार और बाज़ार प्रभाव को मजबूत करते हैं।",
    email: "casandhu@yahoo.co.in",
  },
  {
    nameEn: "Anjali Devi",
    nameHi: "अंजली देवी",
    roleEn: "Community Outreach & SHG Coordination",
    roleHi: "कम्युनिटी आउटरीच एवं SHG समन्वय",
    descEn:
      "A dedicated community mobilizer leading farmer awareness programmes, grassroots training, and coordination with SHGs and Mahila Mandals. She champions organic farming adoption and rural capacity building, ensuring strong community participation and effective last-mile impact of BioSwarn initiatives.",
    descHi:
      "समुदाय स्तर पर सक्रिय नेतृत्वकर्ता, जो किसान जागरूकता कार्यक्रम, जमीनी प्रशिक्षण और SHG व महिला मंडलों के साथ समन्वय करती हैं। वे ऑर्गेनिक खेती अपनाने और ग्रामीण क्षमता निर्माण को बढ़ावा देकर BioSwarn पहलों का प्रभावी अंतिम-मील प्रभाव सुनिश्चित करती हैं।",
    email: "2211anjali@gmail.com",
  },
];

export default function Team() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const [expandedMembers, setExpandedMembers] = useState<Record<string, boolean>>({});

  const toggleDescription = (memberKey: string) => {
    setExpandedMembers((prev) => ({
      ...prev,
      [memberKey]: !prev[memberKey],
    }));
  };

  return (
    <PageLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50/40 to-white px-6 py-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-teal-200/30 blur-3xl" />
        </div>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
            {isHi ? "लीडरशिप प्रोफाइल" : "Leadership Profiles"}
          </span>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {isHi ? "हमारी टीम" : "Our Team"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty font-body text-base leading-relaxed text-slate-600">
            {isHi
              ? "कृषि, प्रौद्योगिकी और व्यवसाय के विशेषज्ञों की एक समर्पित टीम।"
              : "A dedicated team of experts in agriculture, technology, and business operations."}
          </p>
        </div>
      </section>

      <section className="bg-[#f5fcfa] px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => {
              const isExpanded = expandedMembers[member.nameEn] ?? false;

              return (
                <article
                  key={member.nameEn}
                  className="group flex h-full flex-col rounded-2xl border border-emerald-100/80 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_18px_36px_rgba(15,23,42,0.12)]"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 font-display text-xl font-bold text-white shadow-md ring-4 ring-emerald-100">
                    {(isHi ? member.nameHi : member.nameEn).charAt(0)}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {isHi ? member.nameHi : member.nameEn}
                  </h3>
                  <p className="mt-2 inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-emerald-700">
                    {isHi ? member.roleHi : member.roleEn}
                  </p>
                  <p
                    className="mt-4 text-pretty font-body text-sm leading-7 text-slate-600"
                    style={
                      isExpanded
                        ? undefined
                        : {
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }
                    }
                  >
                    {isHi ? member.descHi : member.descEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleDescription(member.nameEn)}
                    className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-md px-1 text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-600"
                  >
                    {isExpanded ? (isHi ? "कम देखें" : "View Less") : (isHi ? "और देखें" : "View More")}
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                  <div className="mt-5 flex items-center gap-2">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                        aria-label="LinkedIn profile"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-emerald-700"
                      aria-label="Email profile"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span className="truncate text-xs font-medium sm:text-sm">{member.email}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
