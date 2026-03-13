import { motion } from "framer-motion";
import { Sprout, Wheat, Shield, Wrench, Droplets, BarChart3, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useNavigate } from "react-router-dom";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function ProductGrid() {
  const { t } = useI18n();
  const navigate = useNavigate();

  const products = [
    { icon: Sprout, title: t.products.fertilizers, desc: t.products.fertilizersDesc, color: "from-emerald-500/20 to-green-500/20", iconColor: "text-emerald-600" },
    { icon: Wheat, title: t.products.seeds, desc: t.products.seedsDesc, color: "from-amber-500/20 to-yellow-500/20", iconColor: "text-amber-600" },
    { icon: Shield, title: t.products.pesticides, desc: t.products.pesticidesDesc, color: "from-blue-500/20 to-cyan-500/20", iconColor: "text-blue-600" },
    { icon: Wrench, title: t.products.equipment, desc: t.products.equipmentDesc, color: "from-purple-500/20 to-pink-500/20", iconColor: "text-purple-600" },
    { icon: Droplets, title: t.products.irrigation, desc: t.products.irrigationDesc, color: "from-sky-500/20 to-blue-500/20", iconColor: "text-sky-600" },
    { icon: BarChart3, title: t.products.advisory, desc: t.products.advisoryDesc, color: "from-orange-500/20 to-red-500/20", iconColor: "text-orange-600" },
  ];

  return (
    <>
      {/* Products Section */}
      <section id="products" className="relative overflow-hidden bg-background px-6 py-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: easing }}
            className="mb-16 text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary">
              <Sprout className="h-4 w-4" />
              Our Solutions
            </div>
            <h2 className="mb-5 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl" style={{ letterSpacing: "-0.03em" }}>
              {t.products.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty font-body text-lg leading-relaxed text-muted-foreground">
              {t.products.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: easing }}
                className="group relative"
              >
                {/* Hover Glow Effect */}
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary/50 to-emerald-500/50 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-20" />
                
                <div className="relative h-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl group-hover:border-primary/30">
                  {/* Top Accent Line */}
                  <div className={`h-1 bg-gradient-to-r ${item.color.replace('/20', '/100').replace('/20', '/100')}`} />
                  
                  <div className="p-8">
                    {/* Icon Container */}
                    <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-md transition-all duration-300 group-hover:scale-105`}>
                      <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                    </div>
                    
                    <h3 className="mb-3 font-display text-2xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                      {item.title}
                    </h3>
                    
                    <p className="text-pretty font-body text-base leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                    
                    {/* Learn More Link */}
                    <button 
                      onClick={() => navigate('/products')}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/20 px-3 py-1.5 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary/40 hover:bg-primary/5"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
