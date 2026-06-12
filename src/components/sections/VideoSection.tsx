"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { images } from "@/lib/images";

export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" className="relative w-full py-16 sm:py-20 lg:py-28">
      <div className="absolute inset-0">
        <Image
          src={images.video}
          alt="Team working in modern office"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-softing-dark/80" />
      </div>

      <div className="relative w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Video"
          title="Watch How Softing Works"
          description="See our software in action and discover how it can transform your business workflow."
          light
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 w-full"
        >
          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="group relative block w-full overflow-hidden rounded-2xl"
              aria-label="Play video"
            >
              <Image
                src={images.hero.dashboard}
                alt="Video thumbnail"
                width={900}
                height={500}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-colors group-hover:bg-black/50">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-softing-purple shadow-2xl shadow-softing-purple/50"
                >
                  <Play size={32} className="ml-1 text-white" fill="white" />
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-softing-purple"
                  />
                </motion.div>
              </div>
            </button>
          ) : (
            <div className="relative overflow-hidden rounded-2xl bg-black">
              <button
                onClick={() => setPlaying(false)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                aria-label="Close video"
              >
                <X size={20} />
              </button>
              <div className="flex aspect-video items-center justify-center bg-softing-dark">
                <p className="text-white/60">
                  Video player placeholder — embed your demo video here
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
