"use client";

import { motion } from "framer-motion";
import { Play, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { heroFeatures } from "@/lib/data";
import { images } from "@/lib/images";

function FloatingParticle({ delay, x, y }: { delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute h-2 w-2 rounded-full bg-white/20"
      style={{ left: x, top: y }}
      animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#5b4cdb] via-softing-purple to-[#8b5cf6]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-softing-teal/10 blur-3xl" />
        <FloatingParticle delay={0} x="10%" y="20%" />
        <FloatingParticle delay={1} x="80%" y="30%" />
        <FloatingParticle delay={2} x="60%" y="70%" />
        <FloatingParticle delay={0.5} x="25%" y="60%" />
        <FloatingParticle delay={1.5} x="90%" y="50%" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative flex min-h-screen w-full items-center px-4 pt-28 pb-32 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm"
            >
              #1 Software Landing Page Theme
            </motion.span>

            <h1 className="text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
              We Create{" "}
              <span className="bg-gradient-to-r from-softing-teal to-[#81ecec] bg-clip-text text-transparent">
                Awesome
              </span>{" "}
              Software For Your Business
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Softing is a modern, responsive software landing page built for
              SaaS startups, mobile apps, and technology companies. Launch your
              product faster with stunning design.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#pricing" variant="secondary" size="lg">
                <Download size={18} />
                Download Now
              </Button>
              <Button href="#video" variant="outline" size="lg">
                <Play size={18} />
                Watch Video
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              {heroFeatures.map((feat, i) => (
                <motion.div
                  key={feat.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className="flex items-center gap-2 text-sm text-white/70"
                >
                  <feat.icon size={16} className="text-softing-teal" />
                  {feat.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/20 backdrop-blur-sm">
                <Image
                  src={images.hero.dashboard}
                  alt="Software dashboard preview"
                  width={700}
                  height={450}
                  className="rounded-xl"
                  priority
                />
              </div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-8 -bottom-8 w-48 overflow-hidden rounded-xl border border-white/20 bg-white/10 p-1.5 shadow-xl backdrop-blur-sm"
              >
                <Image
                  src={images.hero.laptop}
                  alt="Laptop with code"
                  width={200}
                  height={130}
                  className="rounded-lg"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 left-0">
        <WaveDivider color="#ffffff" />
      </div>
    </section>
  );
}
