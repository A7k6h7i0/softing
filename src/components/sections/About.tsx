"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { aboutPoints } from "@/lib/data";
import { images } from "@/lib/images";

export function About() {
  return (
    <section id="about" className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={images.about}
                alt="Team collaborating on software project"
                width={600}
                height={450}
                className="w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -right-4 -bottom-4 rounded-2xl bg-softing-purple p-6 text-white shadow-xl sm:-right-8 sm:-bottom-8"
            >
              <div className="text-3xl font-bold">12+</div>
              <div className="text-sm text-white/80">Years Experience</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              subtitle="About Us"
              title="About Softing Software"
              className="!mx-0 !text-left"
            />
            <p className="mt-4 text-base leading-relaxed text-softing-gray">
              Softing is a graphically polished, interactive, and highly modern
              software landing page theme. Built specifically for SaaS startups,
              mobile apps, and technology businesses that need a powerful online
              presence.
            </p>
            <p className="mt-4 text-base leading-relaxed text-softing-gray">
              With 40+ custom shortcodes, Revolution Slider integration, and
              one-click demo import, you can launch your product landing page in
              under 5 minutes.
            </p>

            <ul className="mt-8 space-y-4">
              {aboutPoints.map((point, i) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-softing-teal/10">
                    <Check size={14} className="text-softing-teal" />
                  </span>
                  <span className="text-sm text-softing-dark">{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="#services" variant="primary" size="lg">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
