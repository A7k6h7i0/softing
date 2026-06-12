"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { counters } from "@/lib/data";

export function Counters() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-softing-purple to-[#8b5cf6] py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-0 opacity-10">
        <div
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
          className="h-full w-full"
        />
      </div>
      <div className="relative w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {counters.map((counter, i) => (
            <motion.div
              key={counter.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <AnimatedCounter
                value={counter.value}
                suffix={counter.suffix}
                label={counter.label}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
