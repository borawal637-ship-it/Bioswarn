import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const easing = [0.25, 0.1, 0.25, 1] as const;

interface StateInfo {
  id: string;
  nameKey: "punjab" | "haryana" | "himachal";
  path: string;
}

const highlightedStates: StateInfo[] = [
  {
    id: "punjab",
    nameKey: "punjab",
    path: "M120,180 L155,165 L170,185 L165,210 L140,220 L115,210 Z",
  },
  {
    id: "haryana",
    nameKey: "haryana",
    path: "M140,220 L165,210 L180,225 L175,255 L155,260 L135,250 Z",
  },
  {
    id: "himachal",
    nameKey: "himachal",
    path: "M140,140 L175,130 L190,150 L170,185 L155,165 L130,170 Z",
  },
];

// Simplified India outline
const indiaOutline =
  "M100,80 L160,60 L220,70 L280,90 L320,120 L340,170 L350,230 L340,280 L320,340 L280,380 L240,410 L220,430 L200,440 L180,430 L160,410 L140,380 L120,340 L100,300 L90,250 L85,200 L90,150 Z";

export default function IndiaMap() {
  const { t } = useI18n();
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<SVGPathElement>, stateId: string) => {
    const svg = e.currentTarget.closest("svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top - 16,
    });
    setHoveredState(stateId);
  };

  return (
    <section className="py-24 px-6 bg-accent/30">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: easing }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl" style={{ letterSpacing: "-0.02em" }}>
            {t.map.title}
          </h2>
          <p className="mt-4 text-pretty font-body text-lg text-muted-foreground">
            {t.map.subtitle}
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: easing }}
            className="relative w-full max-w-md"
          >
            <svg viewBox="50 40 330 420" className="w-full drop-shadow-sm">
              {/* India outline */}
              <path
                d={indiaOutline}
                fill="hsl(140, 10%, 90%)"
                stroke="hsl(140, 10%, 80%)"
                strokeWidth="1.5"
              />

              {/* Highlighted states */}
              {highlightedStates.map((state) => (
                <path
                  key={state.id}
                  d={state.path}
                  fill={hoveredState === state.id ? "hsl(140, 28%, 22%)" : "hsl(140, 28%, 15%)"}
                  stroke="hsl(60, 15%, 98%)"
                  strokeWidth="1"
                  className="cursor-pointer transition-all duration-300"
                  style={{
                    transformOrigin: "center",
                    transform: hoveredState === state.id ? "scale(1.03)" : "scale(1)",
                  }}
                  onMouseMove={(e) => handleMouseMove(e, state.id)}
                  onMouseLeave={() => setHoveredState(null)}
                />
              ))}
            </svg>

            {/* Tooltip */}
            {hoveredState && (
              <div
                className="pointer-events-none absolute z-20 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-md"
                style={{
                  left: tooltipPos.x,
                  top: tooltipPos.y,
                  transform: "translate(-50%, -100%)",
                }}
              >
                {t.map[hoveredState as keyof typeof t.map]}
              </div>
            )}
          </motion.div>

          {/* Legend */}
          <div className="flex flex-col gap-4 lg:gap-6">
            {highlightedStates.map((state) => (
              <motion.div
                key={state.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: easing }}
                className="flex items-center gap-3 rounded-xl bg-surface p-4 shadow-sm"
                onMouseEnter={() => setHoveredState(state.id)}
                onMouseLeave={() => setHoveredState(null)}
              >
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="font-display text-sm font-semibold text-foreground">
                  {t.map[state.nameKey]}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
