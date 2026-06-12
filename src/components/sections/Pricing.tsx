"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { pricingPlans } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="w-full bg-softing-light py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Pricing"
          title="Choose Your Plan"
          description="Flexible pricing plans designed to grow with your business. Start free, upgrade anytime."
        />

        <div className="mt-8 flex items-center justify-center gap-4">
          <span
            className={cn(
              "text-sm font-medium",
              !annual ? "text-softing-dark" : "text-softing-gray"
            )}
          >
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={cn(
              "relative h-7 w-14 rounded-full transition-colors",
              annual ? "bg-softing-purple" : "bg-gray-300"
            )}
            aria-label="Toggle annual pricing"
          >
            <motion.div
              animate={{ x: annual ? 28 : 4 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm"
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium",
              annual ? "text-softing-dark" : "text-softing-gray"
            )}
          >
            Annual
            <span className="ml-1 text-xs text-softing-teal">(Save 20%)</span>
          </span>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={cn(
                "relative rounded-2xl bg-white p-8 transition-shadow",
                plan.popular
                  ? "shadow-xl shadow-softing-purple/20 ring-2 ring-softing-purple"
                  : "shadow-sm hover:shadow-lg"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-softing-purple px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-softing-dark">{plan.name}</h3>
              <p className="mt-2 text-sm text-softing-gray">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-softing-dark">
                  ${annual ? Math.round(plan.price * 0.8) : plan.price}
                </span>
                <span className="text-sm text-softing-gray">/month</span>
              </div>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="shrink-0 text-softing-teal" />
                    <span className="text-softing-dark">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  href="#contact"
                  variant={plan.popular ? "primary" : "ghost"}
                  size="lg"
                  className={cn(
                    "w-full",
                    !plan.popular && "border border-softing-purple/20"
                  )}
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
