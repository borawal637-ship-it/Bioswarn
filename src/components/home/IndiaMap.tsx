import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Users, MapPin, ChevronDown } from "lucide-react";

const easing = [0.25, 0.1, 0.25, 1] as const;

interface StateData {
  id: string;
  nameKey: "punjab" | "haryana" | "himachal";
  members: number;
  villages: number;
}

const statesData: StateData[] = [
  {
    id: "punjab",
    nameKey: "punjab",
    members: 2500,
    villages: 85,
  },
  {
    id: "haryana",
    nameKey: "haryana",
    members: 1800,
    villages: 62,
  },
  {
    id: "himachal",
    nameKey: "himachal",
    members: 700,
    villages: 28,
  },
];

export default function IndiaMap() {
  const { t } = useI18n();
  const [expandedState, setExpandedState] = useState<string | null>(null);

  const toggleState = (stateId: string) => {
    setExpandedState(expandedState === stateId ? null : stateId);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-accent/40 via-background to-emerald-50/40 px-6 py-24 dark:to-emerald-950/20">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:26px_26px]" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: easing }}
          className="relative z-10 mb-16 text-center"
        >
          <div className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Regional Presence
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl" style={{ letterSpacing: "-0.02em" }}>
            {t.map.title}
          </h2>
          <p className="mt-4 text-pretty font-body text-lg text-muted-foreground">
            {t.map.subtitle}
          </p>
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px] lg:items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: easing }}
            className="relative w-full"
          >
            <div className="rounded-3xl border border-emerald-200/60 bg-white/85 p-3 shadow-xl backdrop-blur-sm dark:border-emerald-800/60 dark:bg-gray-900/60">
              <img 
                src="/india.jpg" 
                alt="India Map - Our Operating Regions" 
                className="w-full rounded-2xl drop-shadow-lg"
              />
            </div>
          </motion.div>

          {/* Interactive State Cards */}
          <div className="flex w-full flex-col gap-4 lg:gap-5">
            {statesData.map((state) => (
              <motion.div
                key={state.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: easing }}
                className="overflow-hidden rounded-2xl border border-emerald-200/60 bg-card shadow-sm transition-colors hover:border-emerald-300/80 dark:border-emerald-800/40"
              >
                {/* State Header - Clickable */}
                <button
                  onClick={() => toggleState(state.id)}
                  className="group flex w-full items-center gap-3 p-4 transition-all duration-300 hover:bg-primary/5"
                >
                  <div className="h-3 w-3 rounded-full bg-primary group-hover:scale-125 transition-transform duration-300" />
                  <span className="font-display text-sm font-semibold uppercase tracking-wide text-foreground">
                    {t.map[state.nameKey]}
                  </span>
                  <motion.div
                    animate={{ rotate: expandedState === state.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-auto"
                  >
                    <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedState === state.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: easing }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 px-4 pb-4">
                        {/* Members */}
                        <div className="flex items-center gap-3 rounded-xl bg-primary/10 p-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="text-xl font-bold text-primary">
                              {state.members.toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground font-medium">
                              Farmer Network
                            </div>
                          </div>
                        </div>

                        {/* Villages */}
                        <div className="flex items-center gap-3 rounded-xl bg-emerald-500/10 p-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20">
                            <MapPin className="h-5 w-5 text-emerald-600" />
                          </div>
                          <div>
                            <div className="text-xl font-bold text-emerald-600">
                              {state.villages}
                            </div>
                            <div className="text-xs text-muted-foreground font-medium">
                              Villages Covered
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
