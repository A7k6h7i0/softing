"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Location",
    detail: "123 Tech Street, San Francisco, CA 94105",
  },
  {
    icon: Phone,
    title: "Phone Number",
    detail: "+1 (555) 123-4567",
  },
  {
    icon: Mail,
    title: "Email Address",
    detail: "hello@softing.com",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="w-full bg-softing-light py-16 sm:py-20 lg:py-28">
      <div className="w-full px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionTitle
          subtitle="Contact"
          title="Get In Touch"
          description="Have a question or want to work together? We'd love to hear from you."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-softing-purple/10">
                  <info.icon size={22} className="text-softing-purple" />
                </div>
                <div>
                  <h4 className="font-semibold text-softing-dark">{info.title}</h4>
                  <p className="mt-1 text-sm text-softing-gray">{info.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-8 shadow-sm lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-softing-dark">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-colors outline-none focus:border-softing-purple focus:ring-2 focus:ring-softing-purple/20"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-softing-dark">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-colors outline-none focus:border-softing-purple focus:ring-2 focus:ring-softing-purple/20"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-softing-dark">
                Subject
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition-colors outline-none focus:border-softing-purple focus:ring-2 focus:ring-softing-purple/20"
                placeholder="How can we help?"
              />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-softing-dark">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm transition-colors outline-none focus:border-softing-purple focus:ring-2 focus:ring-softing-purple/20"
                placeholder="Write your message here..."
              />
            </div>
            <div className="mt-6">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Send size={18} />
                Send Message
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
