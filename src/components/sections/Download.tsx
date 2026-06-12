"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Apple, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export function Download() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-softing-purple to-[#8b5cf6] py-16 sm:py-20 lg:py-28">
      <div className="absolute inset-0 opacity-10">
        <div
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          className="h-full w-full"
        />
      </div>

      <div className="relative w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-softing-teal">
              Download App
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Get Softing On Your Device
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
              Download our mobile app and manage your business on the go.
              Available on iOS and Android with full feature parity.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-6 py-3 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Apple size={28} className="text-white" />
                <div>
                  <div className="text-xs text-white/60">Download on the</div>
                  <div className="text-sm font-semibold text-white">App Store</div>
                </div>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-6 py-3 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <PlayCircle size={28} className="text-white" />
                <div>
                  <div className="text-xs text-white/60">Get it on</div>
                  <div className="text-sm font-semibold text-white">Google Play</div>
                </div>
              </motion.a>
            </div>

            <div className="mt-8">
              <Button href="#pricing" variant="secondary" size="lg">
                Start Free Trial
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={images.download}
                alt="Softing mobile app on phone"
                width={280}
                height={560}
                className="drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
