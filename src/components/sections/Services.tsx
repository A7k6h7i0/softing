"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="w-full bg-softing-light py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Services"
          title="What We Offer"
          description="Comprehensive solutions to help your software business grow and succeed in the digital marketplace."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative text-center"
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md transition-all duration-300 group-hover:bg-softing-purple group-hover:shadow-lg group-hover:shadow-softing-purple/20">
                <service.icon
                  size={32}
                  className="text-softing-purple transition-colors group-hover:text-white"
                />
              </div>
              <h3 className="text-lg font-bold text-softing-dark">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-softing-gray">
                {service.description}
              </p>
              {i < services.length - 1 && (
                <div className="absolute top-10 -right-4 hidden h-0.5 w-8 bg-softing-purple/20 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
