import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function BrandStory() {
  const { t } = useI18n();

  return (
    <section className="bg-gradient-to-br from-muted/30 via-background to-emerald-50/30 px-6 py-24 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950/20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: easing }}
            className="relative"
          >            
            <div className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-white p-3 shadow-2xl dark:border-emerald-800/60 dark:bg-gray-900">
              {/* Image with professional filters */}
              <img
                src="/farming.webp"
                alt="BIOSWARN LLP registered office region"
                className="h-auto w-full rounded-2xl object-cover"
                style={{ 
                  filter: 'brightness(1.03) contrast(1.08) saturate(1.03)',
                  boxShadow: '0 20px 50px rgba(16, 185, 129, 0.18)'
                }}
              />
              
              {/* Subtle gradient overlay for professional look */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/10 via-transparent to-transparent pointer-events-none" />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-emerald-400/15 rounded-full blur-3xl" />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-teal-400/15 rounded-full blur-3xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: easing }}
          >
            <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm md:p-10">
              <div className="mb-4">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                  {t.brandStory.label}
                </span>
              </div>
              <h2 className="mb-6 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl" style={{ letterSpacing: "-0.02em" }}>
                {t.brandStory.title}
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="font-body text-lg leading-relaxed">
                  {t.brandStory.paragraph1}
                </p>
                <p className="font-body text-lg leading-relaxed">
                  {t.brandStory.paragraph2}
                </p>
                <p className="font-body text-lg leading-relaxed">
                  {t.brandStory.paragraph3}
                </p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-border/70 bg-background p-4">
                <div className="font-display text-3xl font-bold text-primary">2Y+</div>
                <div className="mt-1 text-sm text-muted-foreground">{t.brandStory.yearsExperience}</div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background p-4">
                <div className="font-display text-3xl font-bold text-primary">2</div>
                <div className="mt-1 text-sm text-muted-foreground">{t.brandStory.farmers}</div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background p-4">
                <div className="font-display text-3xl font-bold text-primary">1</div>
                <div className="mt-1 text-sm text-muted-foreground">{t.brandStory.states}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
