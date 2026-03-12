import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Sprout, Wheat, Shield, Wrench, Droplets, BarChart3, Cloud, Layers, TrendingUp, Truck, ArrowRight } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function Products() {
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
    { icon: Cloud, title: t.api.weather, desc: t.api.weatherDesc, endpoint: "/api/v1/weather" },
    { icon: Layers, title: t.api.soil, desc: t.api.soilDesc, endpoint: "/api/v1/soil" },
    { icon: TrendingUp, title: t.api.market, desc: t.api.marketDesc, endpoint: "/api/v1/market" },
    { icon: Truck, title: t.api.supply, desc: t.api.supplyDesc, endpoint: "/api/v1/supply" },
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
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: easing }}
                className="group cursor-pointer rounded-2xl bg-surface p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="rounded-xl bg-accent/50 p-6">
                  <item.icon className="mb-4 h-8 w-8 text-primary" />
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-pretty font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-primary">
                    <span className="font-body text-sm font-medium">Learn more</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="bg-primary py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: easing }}
                className="group rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                <item.icon className="mb-4 h-8 w-8 text-primary-foreground/80" />
                <h3 className="font-display text-lg font-semibold text-primary-foreground">{item.title}</h3>
                <p className="mt-2 text-pretty font-body text-sm text-primary-foreground/60 leading-relaxed">{item.desc}</p>
                <code className="mt-4 inline-block rounded-lg bg-black/20 px-3 py-1.5 font-mono text-xs text-primary-foreground/50 tabular-nums">
                  GET {item.endpoint}
                </code>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
