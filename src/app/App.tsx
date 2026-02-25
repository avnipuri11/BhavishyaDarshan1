import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ZodiacGrid } from "./components/ZodiacGrid";
import { ContactUs } from "./components/ContactUs";
import {
  Instagram,
  Twitter,
  Facebook,
  Mail,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
const pramodImage = new URL("./sir1.jpeg", import.meta.url).href;
const satishImage = new URL("./satish.jpeg", import.meta.url).href;
import "../styles/fonts.css";

// Replace this with your actual Google Form URL
const GOOGLE_FORM_URL = "https://forms.gle/Lf9PFAWJrBZW4urt5";

const DriftingStars = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full opacity-20"
          style={{
            width: Math.random() * 3 + 1 + "px",
            height: Math.random() * 3 + 1 + "px",
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#130b2b] text-zinc-100 font-sans selection:bg-[#F5C77A]/30 overflow-x-hidden relative">
      <DriftingStars />

      {/* Global Background with Zodiac Theme */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1735403066380-3259605fb808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6b2RpYWMlMjBzaWducyUyMGFzdHJvbG9neSUyMHBhdHRlcm4lMjBiYWNrZ3JvdW5kJTIwcHVycGxlfGVufDF8fHx8MTc2OTc4OTI1MHww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#130b2b]/95 via-[#1a0b2e]/85 to-[#130b2b]/95" />
      </div>

      <div className="relative z-10">
        <Header googleFormUrl={GOOGLE_FORM_URL} />

        <main>
          <Hero googleFormUrl={GOOGLE_FORM_URL} />

          {/* About Section */}
          <section id="about" className="py-24 relative overflow-hidden">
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
                      About Us
                    </h2>

                    <p className="mb-8 text-lg leading-relaxed text-indigo-200/80 md:text-xl">
                      Bhavishya Darshan began when we realized people don’t just
                      want predictions — they want understanding. We created
                      Bhavishya Darshan to help you feel seen, guided, and less
                      alone.
                    </p>

                    {/* Founders Section */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-6 mb-10">
                      {/* Dr. Pramod Bhargav */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-[#F5C77A]/50 shadow-[0_0_20px_rgba(245,199,122,0.3)]">
                          <ImageWithFallback
                            src={pramodImage}
                            alt="Dr. Pramod Bhargav"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="font-serif text-xl italic text-white">
                          "The stars don't compel, they incline."
                        </p>
                        <div className="mt-2 text-[#F5C77A] font-medium tracking-wide">
                          — Dr. Pramod Bhargav
                        </div>
                        <div className="text-xs text-indigo-300 uppercase tracking-widest mt-1">
                          Founder & Astrologer
                        </div>
                        <div className="mt-3 text-sm text-indigo-200">
                          Contact: +91-94636 44488 <br />
                        </div>
                      </div>

                      {/* Satish Billa */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-[#F5C77A]/50 shadow-[0_0_20px_rgba(245,199,122,0.3)]">
                          <ImageWithFallback
                            src={satishImage}
                            alt="Satish Billa"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="font-serif text-xl italic text-white">
                          "Empowering lives through clarity and cosmic
                          direction."
                        </p>
                        <div className="mt-2 text-[#F5C77A] font-medium tracking-wide">
                          — Satish Billa
                        </div>
                        <div className="text-xs text-indigo-300 uppercase tracking-widest mt-1">
                          Co‑Founder
                        </div>
                        <div className="mt-3 text-sm text-indigo-200">
                          Contact: +91-9872315252 <br />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 w-full max-w-3xl mt-4">
                      <div className="rounded-xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors group-hover:bg-white/10 hover:ring-[#F5C77A]/30">
                        <h4 className="font-serif text-xl font-bold text-purple-200 group-hover:text-[#F5C77A]">
                          Life Guidance
                        </h4>
                        <p className="text-sm text-zinc-400 mt-2">
                          Navigating career paths, personal growth, and destiny
                          with cosmic wisdom.
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors group-hover:bg-white/10 hover:ring-[#F5C77A]/30">
                        <h4 className="font-serif text-xl font-bold text-purple-200 group-hover:text-[#F5C77A]">
                          Relationship Counselling
                        </h4>
                        <p className="text-sm text-zinc-400 mt-2">
                          Understanding compatibility and strengthening bonds
                          through astrological insights.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <ZodiacGrid />

          <ContactUs />

          {/* Quote Section */}
          <motion.section
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="relative overflow-hidden py-32 text-center"
          >
            <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1634703303793-e9f55865119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBzdW4lMjBtb29uJTIwc3RhcnMlMjBhc3Ryb2xvZ3klMjBteXN0aWN8ZW58MXx8fHwxNzY5Nzc5MTU3fDA&ixlib=rb-4.1.0&q=80&w=1920')] bg-cover bg-fixed bg-center opacity-20 blur-sm mix-blend-overlay" />

            {/* Constellation Animation */}
            <div className="absolute inset-0 z-0 opacity-30 flex items-center justify-center pointer-events-none">
              <svg
                width="600"
                height="400"
                viewBox="0 0 600 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M100 300 L200 200 L350 250 L450 150 L550 180"
                  stroke="#F5C77A"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {[
                  { cx: 100, cy: 300 },
                  { cx: 200, cy: 200 },
                  { cx: 350, cy: 250 },
                  { cx: 450, cy: 150 },
                  { cx: 550, cy: 180 },
                ].map((point, i) => (
                  <motion.circle
                    key={i}
                    cx={point.cx}
                    cy={point.cy}
                    r="3"
                    fill="#F5C77A"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: i * 0.3, duration: 0.5 }}
                  />
                ))}
              </svg>
            </div>

            <div className="relative z-10 container mx-auto px-4">
              <blockquote className="font-serif text-3xl font-medium italic leading-relaxed text-white md:text-5xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                "The cosmos is within us. We are made of star-stuff.{" "}
                <br className="hidden md:block" />
                We are a way for the universe to know itself."
              </blockquote>
              <cite className="mt-6 block text-lg font-medium text-[#F5C77A] not-italic">
                — Carl Sagan
              </cite>
            </div>
          </motion.section>

          {/* CTA Section */}
          <section className="relative border-t border-white/5 py-20 text-center backdrop-blur-sm overflow-hidden">
            {/* Starry Astrological Background */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1765120298918-e9932c6c0332?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBuZWJ1bGElMjBzdGFycyUyMGNvc21pYyUyMHNwYWNlfGVufDF8fHx8MTc2OTkzNzcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')] bg-cover bg-center opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#130b2b]/80 via-[#2d1b4e]/70 to-[#130b2b]/80" />

              {/* Twinkling Stars */}
              <div className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                      width: Math.random() * 2 + 1 + "px",
                      height: Math.random() * 2 + 1 + "px",
                      top: Math.random() * 100 + "%",
                      left: Math.random() * 100 + "%",
                    }}
                    animate={{
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: Math.random() * 3 + 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="mb-6 font-serif text-4xl font-bold text-white">
                  Ready to Align Your Stars?
                </h2>
                <p className="mx-auto mb-8 max-w-xl text-lg text-indigo-200/70">
                  Join thousands of others who start their day with Bhavishya
                  Darshan's guidance.
                </p>
                <motion.a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-lg font-medium text-purple-900 transition-all hover:bg-[#F5C77A] hover:text-[#2d1b4e] hover:shadow-[0_0_30px_rgba(245,199,122,0.4)]"
                >
                  Register Now
                </motion.a>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-[#050507]/80 backdrop-blur-md py-12 text-sm text-zinc-400">
          <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2 text-white">
                <Sparkles className="h-5 w-5 text-[#F5C77A]" />
                <span className="font-serif text-xl font-bold">
                  BhavishyaDarshan
                </span>
              </div>
              <p className="text-zinc-500">
                Your daily guide to the universe. <br />
                Unlock the secrets of the stars.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-bold text-white">Features</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    Daily Horoscope
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    Birth Charts
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    Tarot Reading
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-bold text-white">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#F5C77A] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-bold text-white">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/darshan_bhavishya?igsh=MW5leW1kOHhnZDR0Yw=="
                  className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:bg-[#F5C77A] hover:text-[#2d1b4e] transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:bg-[#F5C77A] hover:text-[#2d1b4e] transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:bg-[#F5C77A] hover:text-[#2d1b4e] transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:bg-[#F5C77A] hover:text-[#2d1b4e] transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-white/5 pt-8 text-center text-zinc-600">
            © {new Date().getFullYear()} BhavishyaDarshan Astrology. All rights
            reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}
