import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Linkedin, Mail } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

const teamMembers = [
  { nameEn: "Rajesh Kumar", nameHi: "राजेश कुमार", roleEn: "Founder & CEO", roleHi: "संस्थापक और सीईओ", descEn: "20+ years in agriculture and agribusiness management.", descHi: "कृषि और कृषि व्यवसाय प्रबंधन में 20+ वर्ष।" },
  { nameEn: "Priya Sharma", nameHi: "प्रिया शर्मा", roleEn: "CTO", roleHi: "सीटीओ", descEn: "Former lead engineer at a top Indian tech company. API architecture expert.", descHi: "एक शीर्ष भारतीय तकनीकी कंपनी में पूर्व लीड इंजीनियर। API आर्किटेक्चर विशेषज्ञ।" },
  { nameEn: "Amit Singh", nameHi: "अमित सिंह", roleEn: "Head of Agriculture", roleHi: "कृषि प्रमुख", descEn: "Agricultural scientist with expertise in soil health and crop optimization.", descHi: "मिट्टी स्वास्थ्य और फसल अनुकूलन में विशेषज्ञता वाले कृषि वैज्ञानिक।" },
  { nameEn: "Neha Gupta", nameHi: "नेहा गुप्ता", roleEn: "VP of Operations", roleHi: "संचालन उपाध्यक्ष", descEn: "Supply chain specialist managing distribution across three states.", descHi: "तीन राज्यों में वितरण का प्रबंधन करने वाली आपूर्ति श्रृंखला विशेषज्ञ।" },
  { nameEn: "Vikram Patel", nameHi: "विक्रम पटेल", roleEn: "Lead Data Scientist", roleHi: "लीड डेटा साइंटिस्ट", descEn: "ML specialist building predictive models for crop yield and weather.", descHi: "फसल उपज और मौसम के लिए भविष्यवाणी मॉडल बनाने वाले ML विशेषज्ञ।" },
  { nameEn: "Sunita Devi", nameHi: "सुनीता देवी", roleEn: "Community Lead", roleHi: "सामुदायिक प्रमुख", descEn: "Connects directly with farming communities to understand their needs.", descHi: "किसानों की जरूरतों को समझने के लिए कृषि समुदायों से सीधे जुड़ती हैं।" },
];

export default function Team() {
  const { language } = useI18n();
  const isHi = language === "hi";

  return (
    <PageLayout>
      <section className="bg-primary py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing }}
            className="font-display text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            {isHi ? "हमारी टीम" : "Our Team"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-6 text-pretty font-body text-lg text-primary-foreground/70"
          >
            {isHi
              ? "कृषि, प्रौद्योगिकी और व्यवसाय के विशेषज्ञों की एक समर्पित टीम।"
              : "A dedicated team of experts in agriculture, technology, and business operations."}
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.nameEn}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: easing }}
                className="group rounded-2xl bg-surface p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="rounded-xl bg-accent/50 p-6">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary font-display text-xl font-bold text-primary-foreground">
                    {(isHi ? member.nameHi : member.nameEn).charAt(0)}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {isHi ? member.nameHi : member.nameEn}
                  </h3>
                  <p className="mt-1 font-body text-xs font-medium uppercase tracking-wider text-primary">
                    {isHi ? member.roleHi : member.roleEn}
                  </p>
                  <p className="mt-3 text-pretty font-body text-sm text-muted-foreground leading-relaxed">
                    {isHi ? member.descHi : member.descEn}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                      <Linkedin className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                      <Mail className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
