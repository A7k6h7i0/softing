"use client";

import { motion } from "framer-motion";
import { partners } from "@/lib/data";

export function Partners() {
  return (
    <section className="w-full bg-white py-12">
      <div className="w-full overflow-hidden">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-sm font-medium text-softing-gray"
        >
          Trusted by innovative companies worldwide
        </motion.p>
        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-16"
          >
            {[...partners, ...partners, ...partners].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex shrink-0 items-center gap-2 opacity-40 transition-opacity hover:opacity-70"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-softing-purple/10">
                  <span className="text-sm font-bold text-softing-purple">
                    {name[0]}
                  </span>
                </div>
                <span className="whitespace-nowrap text-lg font-semibold text-softing-dark">
                  {name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
