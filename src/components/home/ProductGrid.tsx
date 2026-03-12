import { motion } from "framer-motion";
import { Sprout, Wheat, Shield, Wrench, Droplets, BarChart3, Cloud, Layers, TrendingUp, Truck } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function ProductGrid() {
  const { t } = useI18n();

  const products = [
    { icon: Sprout, title: t.products.fertilizers, desc: t.products.fertilizersDesc },
    { icon: Wheat, title: t.products.seeds, desc: t.products.seedsDesc },
    { icon: Shield, title: t.products.pesticides, desc: t.products.pesticidesDesc },
    { icon: Wrench, title: t.products.equipment, desc: t.products.equipmentDesc },
    { icon: Droplets, title: t.products.irrigation, desc: t.products.irrigationDesc },
    { icon: BarChart3, title: t.products.advisory, desc: t.products.advisoryDesc },
  ];

  const apis = [
    { icon: Cloud, title: t.api.weather, desc: t.api.weatherDesc },
    { icon: Layers, title: t.api.soil, desc: t.api.soilDesc },
    { icon: TrendingUp, title: t.api.market, desc: t.api.marketDesc },
    { icon: Truck, title: t.api.supply, desc: t.api.supplyDesc },
  ];

  return (
    <>
      {/* Products Section */}
      <section id="products" className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: easing }}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl" style={{ letterSpacing: "-0.02em" }}>
              {t.products.title}
            </h2>
            <p className="mt-4 text-pretty font-body text-lg text-muted-foreground">
              {t.products.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: easing }}
                className="group rounded-2xl bg-surface p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="rounded-xl bg-accent/50 p-6">
                  <item.icon className="mb-4 h-8 w-8 text-primary" />
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-pretty font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Services Section */}
      <section className="bg-primary py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: easing }}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl" style={{ letterSpacing: "-0.02em" }}>
              {t.api.title}
            </h2>
            <p className="mt-4 text-pretty font-body text-lg text-primary-foreground/70">
              {t.api.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {apis.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: easing }}
                className="group rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                <item.icon className="mb-4 h-8 w-8 text-primary-foreground/80" />
                <h3 className="font-display text-lg font-semibold text-primary-foreground">{item.title}</h3>
                <p className="mt-2 text-pretty font-body text-sm text-primary-foreground/60 leading-relaxed">{item.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 font-body text-xs font-medium uppercase tracking-wider text-primary-foreground/50 tabular-nums">
                  REST + GraphQL
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
