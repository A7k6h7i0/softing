"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Share2, Briefcase, Code2, Palette, Camera } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { team } from "@/lib/data";
import { images } from "@/lib/images";

const socialIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  twitter: Share2,
  linkedin: Briefcase,
  github: Code2,
  dribbble: Palette,
  instagram: Camera,
};

export function Team() {
  return (
    <section id="team" className="w-full bg-softing-light py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Our Team"
          title="Meet The Experts"
          description="The talented people behind Softing who make everything possible."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={images.team[i]}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end justify-center gap-3 bg-gradient-to-t from-softing-dark/80 via-transparent to-transparent pb-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {Object.entries(member.social).map(([platform, href]) => {
                    const Icon = socialIcons[platform];
                    if (!Icon) return null;
                    return (
                      <a
                        key={platform}
                        href={href}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-softing-purple"
                        aria-label={`${member.name} on ${platform}`}
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-bold text-softing-dark">{member.name}</h3>
                <p className="mt-1 text-sm text-softing-gray">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
