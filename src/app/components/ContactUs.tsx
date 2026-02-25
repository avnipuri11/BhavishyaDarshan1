import type { FC } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Star } from "lucide-react";

export const ContactUs: FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-600/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-600/30 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto max-w-4xl"
        >
          <div className="group relative rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#2d1b4e]/80 to-[#1a0b2e]/80 p-8 md:p-12 backdrop-blur-md shadow-[0_0_50px_-12px_rgba(168,85,247,0.2)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_0_80px_rgba(168,85,247,0.5)] hover:border-[#F5C77A]/30">
            <div className="absolute inset-0 -z-10 bg-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl rounded-3xl" />

            <div className="flex flex-col items-center text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10 text-[#F5C77A] ring-1 ring-[#F5C77A]/30 transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#F5C77A]/10 group-hover:shadow-[0_0_30px_rgba(245,199,122,0.4)]">
                <Star className="h-8 w-8" />
              </div>

              <h2 className="mb-6 font-serif text-3xl font-bold text-white md:text-5xl group-hover:text-[#F5C77A] transition-colors">
                Contact Us
              </h2>

              <p className="mb-12 text-lg leading-relaxed text-indigo-200/80 md:text-xl">
                Reach out to Dr. Pramod Bhargav or Mr. Satish Billa for
                personalized astrological consultations and cosmic guidance.
              </p>

              {/* Contact Information */}
              <div className="grid grid-cols-1 gap-8 w-full max-w-2xl">
                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 rounded-xl bg-white/5 p-6 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-[#F5C77A]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C77A]/10 text-[#F5C77A] ring-1 ring-[#F5C77A]/30">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-lg font-bold text-purple-200">
                      Phone
                    </h4>
                    <a
                      href="tel:+919463644488"
                      className="text-xl text-white hover:text-[#F5C77A] transition-colors"
                    >
                      +91 94636 44488 / +91 9872315252
                    </a>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 rounded-xl bg-white/5 p-6 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-[#F5C77A]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C77A]/10 text-[#F5C77A] ring-1 ring-[#F5C77A]/30">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-lg font-bold text-purple-200">
                      Email
                    </h4>
                    <a
                      href="mailto:psbhargav@gmail.com"
                      className="text-xl text-white hover:text-[#F5C77A] transition-colors break-all"
                    >
                      psbhargav@gmail.com
                    </a>
                  </div>
                </motion.div>

                {/* Office Hours */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 rounded-xl bg-white/5 p-6 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-[#F5C77A]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C77A]/10 text-[#F5C77A] ring-1 ring-[#F5C77A]/30">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-lg font-bold text-purple-200">
                      Consultation Hours
                    </h4>
                    <p className="text-xl text-white">
                      Mon - Sat: 10:00 AM - 6:00 PM IST
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="mt-12 text-center">
                <p className="text-sm text-indigo-300/60 italic">
                  "Every consultation is a journey into understanding your
                  cosmic blueprint."
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
