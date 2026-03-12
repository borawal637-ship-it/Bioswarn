import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Target, Eye, Award, Users } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

const values = [
  { icon: Target, titleEn: "Our Mission", titleHi: "हमारा मिशन", descEn: "To bridge the gap between traditional agriculture and modern technology, empowering farmers with precision inputs and digital tools.", descHi: "पारंपरिक कृषि और आधुनिक प्रौद्योगिकी के बीच की खाई को पाटना, किसानों को सटीक इनपुट और डिजिटल उपकरणों से सशक्त बनाना।" },
  { icon: Eye, titleEn: "Our Vision", titleHi: "हमारी दृष्टि", descEn: "To become India's leading agri-tech enterprise, setting the standard for integrated agricultural solutions across South Asia.", descHi: "भारत का अग्रणी कृषि-तकनीक उद्यम बनना, दक्षिण एशिया में एकीकृत कृषि समाधानों के लिए मानक स्थापित करना।" },
  { icon: Award, titleEn: "Quality First", titleHi: "गुणवत्ता सबसे पहले", descEn: "Every product undergoes rigorous quality control. Our API services maintain 99.9% uptime with enterprise-grade security.", descHi: "हर उत्पाद कठोर गुणवत्ता नियंत्रण से गुजरता है। हमारी API सेवाएं एंटरप्राइज़-ग्रेड सुरक्षा के साथ 99.9% अपटाइम बनाए रखती हैं।" },
  { icon: Users, titleEn: "Farmer Focused", titleHi: "किसान केंद्रित", descEn: "With over 50,000 farmers in our network, we design solutions from the ground up based on real agricultural needs.", descHi: "हमारे नेटवर्क में 50,000 से अधिक किसानों के साथ, हम वास्तविक कृषि आवश्यकताओं के आधार पर शुरू से समाधान डिज़ाइन करते हैं।" },
];

export default function About() {
  const { language } = useI18n();
  const isHi = language === "hi";

  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-primary py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing }}
            className="font-display text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            {isHi ? "हमारे बारे में" : "About Falcon eBiz"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-6 text-pretty font-body text-lg text-primary-foreground/70"
          >
            {isHi
              ? "2015 में स्थापित, फाल्कन ईबिज़ चंडीगढ़, भारत से कृषि और प्रौद्योगिकी के चौराहे पर काम करता है।"
              : "Founded in 2015, Falcon eBiz operates at the intersection of agriculture and technology from Chandigarh, India. We serve over 50,000 farmers across Punjab, Haryana, and Himachal Pradesh."}
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-accent/30">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { num: "50K+", label: isHi ? "किसान" : "Farmers" },
            { num: "3", label: isHi ? "राज्य" : "States" },
            { num: "99.9%", label: isHi ? "API अपटाइम" : "API Uptime" },
            { num: "200+", label: isHi ? "उत्पाद" : "Products" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: easing }}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold text-primary tabular-nums">{stat.num}</div>
              <div className="mt-1 font-body text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {values.map((item, i) => (
              <motion.div
                key={item.titleEn}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: easing }}
                className="rounded-2xl bg-surface p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <item.icon className="mb-4 h-8 w-8 text-primary" />
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {isHi ? item.titleHi : item.titleEn}
                </h3>
                <p className="mt-3 text-pretty font-body text-sm text-muted-foreground leading-relaxed">
                  {isHi ? item.descHi : item.descEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
