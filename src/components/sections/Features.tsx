"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { features } from "@/lib/data";

export function Features() {
  return (
    <section id="features" className="w-full bg-softing-light py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Features"
          title="Why Choose Softing"
          description="Everything you need to build a stunning software landing page that converts visitors into customers."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-softing-purple/10"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-softing-purple/10 transition-colors group-hover:bg-softing-purple group-hover:text-white">
                <feature.icon
                  size={26}
                  className="text-softing-purple transition-colors group-hover:text-white"
                />
              </div>
              <h3 className="text-lg font-bold text-softing-dark">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-softing-gray">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
