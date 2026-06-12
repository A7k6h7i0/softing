"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { blogPosts } from "@/lib/data";

export function Blog() {
  return (
    <section id="blog" className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Blog"
          title="Latest News & Articles"
          description="Stay updated with the latest trends in software development, design, and marketing."
        />

        <div className="mt-12 grid w-full gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group flex w-full flex-col overflow-hidden rounded-none bg-softing-light sm:rounded-2xl transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-softing-purple px-3 py-1 text-xs font-semibold text-white">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-softing-gray">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <h3 className="mt-3 text-base font-bold text-softing-dark transition-colors group-hover:text-softing-purple sm:text-lg">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-softing-gray">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-softing-purple transition-all hover:gap-2"
                >
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
