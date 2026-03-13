import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Sprout, ArrowRight } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function Products() {
  const { t } = useI18n();

  const products = [
    {
      title: "Nano Amino Booster",
      desc: "Nano Amino Booster (Organic Liquid Fertilizer) is a concentrated plant growth promoter that enhances photosynthesis, improves nutrient uptake, and supports healthy crop development. It helps increase plant strength, yield, and overall crop productivity.",
      image: "/nanoaminobooster1.png"
    },
    {
      title: "Amino Booster",
      desc: "Amino Booster is an organic granular fertilizer that enriches soil with essential nutrients and amino acids. It supports strong root development, improves plant growth, and increases overall crop productivity.",
      image: "/aminobooster2.webp"
    },
    {
      title: "Amino Dhaara",
      desc: "Amino Dhaara is an amino acid–based organic liquid fertilizer that promotes faster plant growth, improves nutrient absorption, and enhances flowering and crop yield. It helps strengthen plant metabolism and supports healthy development of fruits, vegetables, and other crops.",
      image: "/aminoDhaara.png"
    },
    {
      title: "Amino Kaala Sona",
      desc: "Amino Kaala Sona is a nutrient-rich organic fertilizer that improves soil fertility and stimulates strong plant growth. It helps enhance nutrient absorption, root development, and overall crop yield for healthier plants.",
      image: "/kalasona.webp"
    },
    {
      title: "Amino Shakti",
      desc: "Amino Shakti is an organic plant growth fertilizer that strengthens plant roots and promotes healthy flowering and crop development. It enhances nutrient absorption and improves overall plant vitality for better yield.",
      image: "/aminoShakti.png"
    },
  ];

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
            {t.products.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-6 text-pretty font-body text-lg text-primary-foreground/70"
          >
            {t.products.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="relative py-28 px-6 overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 dark:from-emerald-950 dark:via-teal-950 dark:to-green-950">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98112_1px,transparent_1px),linear-gradient(to_bottom,#10b98112_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Decorative Blurs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easing }}
            className="mb-16 text-center"
          >
            <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-emerald-500/15 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-sm font-semibold shadow-lg backdrop-blur-sm">
              <Sprout className="h-4 w-4" />
              Our Solutions
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-emerald-800 via-teal-700 to-green-800 dark:from-emerald-200 dark:via-teal-200 dark:to-green-200 bg-clip-text text-transparent mb-4" style={{ letterSpacing: "-0.03em" }}>
              Our Minerals & Products
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: easing }}
                className="group relative"
              >
                {/* Glow on Hover */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-500" />
                
                <div className="relative h-full rounded-2xl bg-white dark:bg-gray-800 border border-emerald-200 dark:border-emerald-800 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-500 overflow-hidden group-hover:border-emerald-400 dark:group-hover:border-emerald-600">
                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      style={{ filter: 'brightness(1.05) contrast(1.1)' }}
                    />
                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent" />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-pretty font-body text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                      {item.desc}
                    </p>
                    
                    {/* Learn More Link */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 group-hover:gap-3 transition-all duration-300">
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                  
                  {/* Bottom Accent */}
                  <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
