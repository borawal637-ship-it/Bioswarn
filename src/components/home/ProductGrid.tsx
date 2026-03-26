import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductGrid() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const initiatives = [
    {
      title: isHi ? "सर्कुलर बायो-इकोनॉमी नवाचार" : "Circular Bio-Economy Innovation",
      desc: isHi
        ? "कृषि अपशिष्ट को वैज्ञानिक तरीके से जैविक इनपुट में बदलकर टिकाऊ कृषि चक्र बनाना।"
        : "Creating a sustainable agricultural loop by converting farm waste into scientifically validated organic inputs.",
      details: isHi
        ? "BioSwarn कृषि अवशेषों, जैविक बाइंडर्स और खनिज स्रोतों को उपयोगी उर्वरक समाधानों में बदलकर संसाधन दक्षता और मिट्टी पुनर्जीवन को बढ़ावा देता है।"
        : "BioSwarn transforms agricultural residues, organic binders, and mineral sources into high-performance fertilizer solutions that improve resource efficiency and soil regeneration.",
      image: "/organic-fertilizer.jpg",
      alt: isHi ? "सर्कुलर बायो इकोनॉमी" : "Circular bio-economy",
    },
    {
      title: isHi ? "मिट्टी स्वास्थ्य के लिए खनिज फोर्टिफिकेशन" : "Mineral Fortification for Soil Health",
      desc: isHi
        ? "रॉक फॉस्फेट और रॉक पोटाश से दीर्घकालिक, संतुलित पोषण।"
        : "Long-term balanced nutrition with natural rock phosphate and rock potash.",
      details: isHi
        ? "प्राकृतिक खनिजों का धीमा-मुक्ति पोषण मिट्टी की संरचना सुधारता है, पोषक असंतुलन घटाता है और फसल की गुणवत्ता बढ़ाता है।"
        : "Natural mineral fortification provides slow-release nutrition, improves soil structure, reduces nutrient imbalance, and supports crop quality.",
      image: "/bio-pesticide.jpg",
      alt: isHi ? "खनिज फोर्टिफिकेशन" : "Mineral fortification",
    },
    {
      title: isHi ? "प्राकृतिक बाइंडिंग और मृदा कंडीशनिंग" : "Natural Binding & Soil Conditioning",
      desc: isHi
        ? "गोबर आधारित ऑर्गेनिक बाइंडर्स से मिट्टी की बनावट और नमी धारण क्षमता में सुधार।"
        : "Improving texture and moisture retention through organic cow/goat manure binders.",
      details: isHi
        ? "प्रोसेस्ड गाय/बकरी खाद मिट्टी की माइक्रोबियल गतिविधि बढ़ाती है, भौतिक संरचना बेहतर करती है और स्वस्थ जड़ विकास को सक्षम बनाती है।"
        : "Processed cow/goat manure binders increase microbial activity, enhance soil texture, and support healthier root architecture.",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80",
      alt: isHi ? "मृदा कंडीशनिंग" : "Soil conditioning",
    },
    {
      title: isHi ? "किसान-केंद्रित टिकाऊ समाधान" : "Farmer-Centric Sustainable Solutions",
      desc: isHi
        ? "फार्म-विशिष्ट सलाह, लागत-संवेदनशील उत्पाद और बेहतर उपज की दिशा में समाधान।"
        : "Farm-specific guidance, cost-sensitive products, and yield-focused organic solutions.",
      details: isHi
        ? "BioSwarn किसानों को फसल चरण के अनुसार पोषण योजना, प्रमाणन समर्थन और भरोसेमंद प्रदर्शन प्रदान करने पर केंद्रित है।"
        : "BioSwarn focuses on stage-wise crop nutrition, certification support, and reliable field performance for long-term farmer prosperity.",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
      alt: isHi ? "किसान समाधान" : "Farmer solutions",
    },
    {
      title: isHi ? "वेस्ट-टू-वेल्थ पर्यावरणीय प्रभाव" : "Waste-to-Wealth Environmental Impact",
      desc: isHi
        ? "कचरे को मूल्यवान कृषि इनपुट में बदलकर रसायनिक रनऑफ और प्रदूषण कम करना।"
        : "Reducing pollution and chemical runoff by turning waste streams into valuable farm inputs.",
      details: isHi
        ? "यह मॉडल स्वच्छ उत्पादन, जैव विविधता संरक्षण और दीर्घकालिक कार्बन-सकारात्मक खेती की दिशा में मजबूत कदम है।"
        : "This model supports cleaner production, biodiversity protection, and long-term carbon-positive farming pathways.",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
      alt: isHi ? "वेस्ट टू वेल्थ" : "Waste to wealth",
    },
    {
      title: isHi ? "स्थानीय संसाधन और ग्रामीण आजीविका" : "Local Resource Utilization & Rural Livelihoods",
      desc: isHi
        ? "स्थानीय संसाधनों और महिला समूहों के साथ साझेदारी से ग्रामीण आय सशक्त करना।"
        : "Empowering rural incomes through local resource use and women-led community partnerships.",
      details: isHi
        ? "SHGs और मह‍िला मंडलों के साथ BioSwarn का सहयोग ज्ञान, आय और स्थानीय उद्यमशीलता को एक साथ बढ़ाता है।"
        : "BioSwarn’s collaboration with SHGs and Mahila Mandals drives local entrepreneurship, secondary income, and community-led organic adoption.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
      alt: isHi ? "ग्रामीण आजीविका" : "Rural livelihoods",
    },
  ];

  return (
    <section id="products" className="bg-[#f7f5ef] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            {isHi ? "मुख्य पहल" : "Key Initiatives"}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-base text-slate-600">
            {isHi
              ? "BioSwarn की प्रमुख पहलें मिट्टी पुनर्जीवन, प्राकृतिक पोषण, पर्यावरण संरक्षण और किसान समृद्धि पर केंद्रित हैं।"
              : "BioSwarn’s core initiatives focus on soil regeneration, natural nutrition, environmental impact, and farmer prosperity."}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {initiatives.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-[#e6e2d7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="mb-2 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="min-h-[48px] text-sm leading-relaxed text-slate-600">{item.desc}</p>

                <button
                  type="button"
                  onClick={() => setExpandedCard(expandedCard === index ? null : index)}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#25692A]"
                >
                  <span>{expandedCard === index ? (isHi ? "कम दिखाएँ" : "Show Less") : (isHi ? "और जानें" : "Learn More")}</span>
                  <ArrowRight className={`h-4 w-4 transition-transform ${expandedCard === index ? "rotate-90" : ""}`} />
                </button>

                {expandedCard === index && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.details}</p>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
