import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Target, Eye, Award, Users } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

const values = [
  { icon: Target, titleEn: "Company Status", titleHi: "कंपनी स्थिति", descEn: "BIOSWARN LLP is Active and registered with MCA under LLPIN ACF-3919.", descHi: "BIOSWARN LLP सक्रिय है और MCA में LLPIN ACF-3919 के साथ पंजीकृत है।" },
  { icon: Eye, titleEn: "Incorporation", titleHi: "स्थापना", descEn: "Date of Incorporation: 7th February, 2024 | RoC: RoC-Himachal Pradesh.", descHi: "स्थापना तिथि: 7 फरवरी, 2024 | RoC: RoC-हिमाचल प्रदेश।" },
  { icon: Award, titleEn: "Business Activity", titleHi: "व्यावसायिक गतिविधि", descEn: "Activity: Manufacture of chemicals and chemical products.", descHi: "गतिविधि: रसायन और रासायनिक उत्पादों का निर्माण।" },
  { icon: Users, titleEn: "Designated Partners", titleHi: "डिज़ाइनेटेड पार्टनर्स", descEn: "SWARNA DEVI (DIN: 10497205) and SUMEET SINGH (DIN: 10497204).", descHi: "स्वर्णा देवी (DIN: 10497205) और सुमीत सिंह (DIN: 10497204)।" },
];

export default function About() {
  const { language } = useI18n();
  const isHi = language === "hi";

  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-primary py-16 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing }}
            className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            {isHi ? "हमारे बारे में" : "About Us"}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-4 space-y-2"
          >
            <p className="text-pretty font-body text-sm text-primary-foreground/80 leading-relaxed">
              {isHi
                ? "BIOSWARN LLP एक सक्रिय LLP है, जिसकी स्थापना 7 फरवरी 2024 को हुई थी।"
                : "BIOSWARN LLP is an active LLP incorporated on 7th February, 2024."}
            </p>
            <p className="text-pretty font-body text-sm text-primary-foreground/70 leading-relaxed">
              {isHi
                ? "यह RoC-हिमाचल प्रदेश में पंजीकृत है और इसका LLPIN ACF-3919 है।"
                : "Registered with RoC-Himachal Pradesh under LLPIN ACF-3919."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Left Column - About Text */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: easing }}
                className="space-y-6"
              >
                <p className="text-pretty font-body text-base text-foreground/80 leading-relaxed text-justify">
                  BIOSWARN LLP (LLPIN: ACF-3919) is incorporated with MCA on 7th February, 2024 and is currently marked as Active. The LLP is registered at Registrar of Companies, RoC-Himachal Pradesh, with paid-up capital of ₹10,000.
                </p>
                <p className="text-pretty font-body text-base text-foreground/80 leading-relaxed text-justify">
                  The registered office address of BIOSWARN LLP is: C/o Lali Devi, Vill Bhagotla, Bhagotla, Kangra, Palampur, Himachal Pradesh, India, 176059. The primary business activity is manufacture of chemicals and chemical products.
                </p>
                <p className="text-pretty font-body text-base text-foreground/80 leading-relaxed text-justify">
                  The designated partners are SWARNA DEVI (DIN: 10497205) and SUMEET SINGH (DIN: 10497204), both appointed on 7th February, 2024. Latest available balance sheet date is 31st March, 2024.
                </p>
              </motion.div>
            </div>

            {/* Right Column - Inspiration */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easing }}
                className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 p-5 shadow-sm border border-emerald-200 dark:border-emerald-800"
              >
                <h2 className="font-display text-lg font-semibold text-foreground mb-3">
                  Company Snapshot
                </h2>
                <p className="font-body text-xs text-muted-foreground leading-relaxed mb-3 text-center italic">
                  Official publicly available company highlights.
                </p>
                <div className="space-y-2.5">
                  <div>
                    <h3 className="font-display text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">#LLPIN</h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      ACF-3919
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">#STATUS</h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      Active
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">#ROC</h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      RoC-Himachal Pradesh
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">#CAPITAL</h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">
                      ₹10,000 paid-up capital
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Operations */}
      <section className="relative py-24 px-6 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easing }}
            className="mb-12 text-center"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              {isHi ? "कंपनी विवरण" : "Company Details"}
            </h2>
            <p className="text-pretty font-body text-base text-muted-foreground max-w-2xl mx-auto">
              {isHi ? "महत्वपूर्ण पंजीकरण एवं प्रबंधन जानकारी" : "Important registration and management information"}
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                titleEn: "Incorporation Data",
                titleHi: "स्थापना डेटा",
                descEn: "Date of Incorporation: 7th February, 2024 | Company Age: 2 years, 1 months & 5 days | Latest Balance Sheet: 31st March, 2024.",
                descHi: "स्थापना तिथि: 7 फरवरी 2024 | कंपनी आयु: 2 वर्ष, 1 माह और 5 दिन | नवीनतम बैलेंस शीट: 31 मार्च 2024।",
                image: "/products.webp",
                gradient: "from-emerald-500/20 to-green-500/20"
              },
              {
                titleEn: "Registered Address",
                titleHi: "पंजीकृत पता",
                descEn: "C/o Lali Devi, Vill Bhagotla, Bhagotla, Kangra, Palampur, Himachal Pradesh, India, 176059.",
                descHi: "सी/ओ लाली देवी, विल भगोटला, भगोटला, कांगड़ा, पालमपुर, हिमाचल प्रदेश, भारत, 176059।",
                image: "/Weather-Station-Agriculture-Farming.webp",
                gradient: "from-blue-500/20 to-cyan-500/20"
              },
              {
                titleEn: "Partners",
                titleHi: "पार्टनर्स",
                descEn: "Designated Partners: SWARNA DEVI and SUMEET SINGH. Both appointed on 7th February, 2024.",
                descHi: "डिज़ाइनेटेड पार्टनर्स: स्वर्णा देवी और सुमीत सिंह। दोनों की नियुक्ति 7 फरवरी 2024 को हुई।",
                image: "/framer1.webp",
                gradient: "from-amber-500/20 to-yellow-500/20"
              },
            ].map((item, i) => (
              <motion.div
                key={item.titleEn}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1, ease: easing }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" 
                     style={{ background: `linear-gradient(135deg, rgba(34,197,94,0.3), rgba(16,185,129,0.3))` }} />
                
                <div className="relative rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`} />
                    <img 
                      src={item.image} 
                      alt={item.titleEn}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {isHi ? item.titleHi : item.titleEn}
                    </h3>
                    
                    <p className="text-pretty font-body text-sm text-muted-foreground leading-relaxed">
                      {isHi ? item.descHi : item.descEn}
                    </p>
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
