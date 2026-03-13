import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { MapPin, Clock, Briefcase, ChevronRight } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

const jobs = [
  { id: 1, titleEn: "Senior Backend Engineer", titleHi: "सीनियर बैकएंड इंजीनियर", dept: "Engineering", location: "Chandigarh", type: "Full-time", descEn: "Build and scale our API infrastructure serving thousands of agricultural businesses. Experience with Node.js, PostgreSQL, and distributed systems required.", descHi: "हजारों कृषि व्यवसायों की सेवा करने वाले हमारे API बुनियादी ढांचे का निर्माण और स्केल करें।" },
  { id: 2, titleEn: "Data Scientist — AgriTech", titleHi: "डेटा साइंटिस्ट — एग्रीटेक", dept: "Data", location: "Chandigarh / Remote", type: "Full-time", descEn: "Develop ML models for crop yield prediction, soil analysis, and weather forecasting. PhD or MS in relevant field preferred.", descHi: "फसल उपज भविष्यवाणी, मिट्टी विश्लेषण और मौसम पूर्वानुमान के लिए ML मॉडल विकसित करें।" },
  { id: 3, titleEn: "Agricultural Field Specialist", titleHi: "कृषि क्षेत्र विशेषज्ञ", dept: "Agriculture", location: "Punjab", type: "Full-time", descEn: "Work directly with farmers to assess soil health, recommend inputs, and deploy precision agriculture solutions in the field.", descHi: "मिट्टी स्वास्थ्य का आकलन करने, इनपुट की सिफारिश करने के लिए किसानों के साथ सीधे काम करें।" },
  { id: 4, titleEn: "Product Designer", titleHi: "प्रोडक्ट डिज़ाइनर", dept: "Design", location: "Chandigarh", type: "Full-time", descEn: "Design intuitive interfaces for our farmer-facing mobile app and enterprise API dashboard. Experience with B2B SaaS design preferred.", descHi: "हमारे किसान-केंद्रित मोबाइल ऐप और एंटरप्राइज़ API डैशबोर्ड के लिए सहज इंटरफ़ेस डिज़ाइन करें।" },
  { id: 5, titleEn: "Supply Chain Manager", titleHi: "आपूर्ति श्रृंखला प्रबंधक", dept: "Operations", location: "Haryana", type: "Full-time", descEn: "Manage end-to-end logistics for agricultural inputs distribution across Northern India. 5+ years experience in supply chain management.", descHi: "उत्तर भारत में कृषि इनपुट वितरण के लिए एंड-टू-एंड लॉजिस्टिक्स का प्रबंधन करें।" },
];

export default function Careers() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const [expandedId, setExpandedId] = useState<number | null>(null);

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
            {isHi ? "करियर" : "Careers at BIOSWARN LLP"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-6 text-pretty font-body text-lg text-primary-foreground/70"
          >
            {isHi
              ? "कृषि के भविष्य का निर्माण करने वाली टीम में शामिल हों।"
              : "Join the team building the future of agriculture. We're looking for passionate people who want to make a real impact."}
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 font-display text-2xl font-semibold text-foreground">
            {isHi ? "खुली पोजीशन" : "Open Positions"} 
            <span className="ml-2 inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 font-body text-xs font-medium text-accent-foreground tabular-nums">{jobs.length}</span>
          </h2>

          <div className="flex flex-col gap-3">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: easing }}
                className="rounded-2xl bg-surface shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <button
                  onClick={() => setExpandedId(expandedId === job.id ? null : job.id)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {isHi ? job.titleHi : job.titleEn}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <span className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                        <Briefcase className="h-3 w-3" /> {job.dept}
                      </span>
                      <span className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {job.type}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${expandedId === job.id ? "rotate-90" : ""}`} />
                </button>

                {expandedId === job.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.2, ease: easing }}
                    className="border-t border-border px-6 pb-6 pt-4"
                  >
                    <p className="text-pretty font-body text-sm text-muted-foreground leading-relaxed">
                      {isHi ? job.descHi : job.descEn}
                    </p>
                    <button className="mt-4 rounded-lg bg-primary px-5 py-2.5 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                      {isHi ? "आवेदन करें" : "Apply Now"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
