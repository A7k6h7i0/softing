"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/lib/data";
import { images } from "@/lib/images";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Clients Say"
          description="Don't just take our word for it — hear from the businesses that trust Softing."
        />

        <div className="relative mt-12 w-full max-w-5xl lg:mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-softing-light p-8 sm:p-12"
            >
              <Quote
                size={40}
                className="mb-6 text-softing-purple/30"
                fill="currentColor"
              />
              <p className="text-lg leading-relaxed text-softing-dark italic sm:text-xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Image
                  src={images.testimonials[current]}
                  alt={testimonials[current].name}
                  width={56}
                  height={56}
                  className="rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-softing-dark">
                    {testimonials[current].name}
                  </div>
                  <div className="text-sm text-softing-gray">
                    {testimonials[current].role}
                  </div>
                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-softing-gray transition-colors hover:border-softing-purple hover:text-softing-purple"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-softing-purple"
                      : "w-2 bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-softing-gray transition-colors hover:border-softing-purple hover:text-softing-purple"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
