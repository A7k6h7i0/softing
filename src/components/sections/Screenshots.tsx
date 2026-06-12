"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { screenshotTabs } from "@/lib/data";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

export function Screenshots() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="screenshots" className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Screenshots"
          title="Beautiful App Interface"
          description="Explore our stunning dashboard and application interfaces designed for maximum user engagement."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {screenshotTabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={cn(
                "rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300",
                activeTab === i
                  ? "bg-softing-purple text-white shadow-lg shadow-softing-purple/30"
                  : "bg-softing-light text-softing-gray hover:bg-softing-purple/10 hover:text-softing-purple"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative mt-12 w-full">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 p-3 shadow-2xl">
            <div className="mb-3 flex items-center gap-2 px-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={images.screenshots[activeTab]}
                  alt={`${screenshotTabs[activeTab]} screenshot`}
                  width={900}
                  height={550}
                  className="w-full rounded-lg"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
