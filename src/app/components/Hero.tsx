import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
const zodiacWheelImage = new URL("./Wheel.png", import.meta.url).href;

interface HeroProps {
  googleFormUrl: string;
}

export const Hero: React.FC<HeroProps> = ({ googleFormUrl }) => {
  const { scrollY } = useScroll();

  const yStars1 = useTransform(scrollY, [0, 1000], [0, -150]);
  const yStars2 = useTransform(scrollY, [0, 1000], [0, -300]);

  return (
    <div
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-28"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1710270822096-ccfa274be004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwcHVycGxlJTIwZ2FsYXh5JTIwc3RhcnMlMjBjb3Ntb3MlMjBhc3Ryb2xvZ3l8ZW58MXx8fHwxNzY5Nzc5MTU3fDA&ixlib=rb-4.1.0&q=80&w=1920"
          alt="Galaxy Background"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#130b2b] via-[#130b2b]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#130b2b]/80 via-transparent to-[#130b2b]/80" />
      </div>

      {/* Parallax Stars */}
      <motion.div
        style={{ y: yStars1 }}
        className="absolute inset-0 z-0 pointer-events-none opacity-50"
      >
        <div className="absolute top-1/4 left-1/4 h-1 w-1 bg-white rounded-full shadow-[0_0_10px_white]" />
        <div className="absolute top-1/3 right-1/4 h-1.5 w-1.5 bg-purple-200 rounded-full shadow-[0_0_10px_purple]" />
        <div className="absolute bottom-1/3 left-1/3 h-1 w-1 bg-[#F5C77A] rounded-full" />
      </motion.div>
      <motion.div
        style={{ y: yStars2 }}
        className="absolute inset-0 z-0 pointer-events-none opacity-30"
      >
        <div className="absolute top-1/2 left-1/2 h-1 w-1 bg-white rounded-full" />
        <div className="absolute top-20 right-20 h-2 w-2 bg-white rounded-full blur-[1px]" />
      </motion.div>

      {/* Zodiac Wheel behind Bhavishya Darshan */}
      <motion.div
        className="absolute z-0 w-[700px] h-[700px] md:w-[1000px] md:h-[1000px] pointer-events-none flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
        style={{ opacity: 0.4 }}
      >
        <img
          src={zodiacWheelImage}
          alt="Zodiac Wheel Background"
          className="w-full h-full object-contain"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h1 className="mb-3 font-serif text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl tracking-tight drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]">
            Bhavishya Darshan
          </h1>

          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center rounded-full border border-[#F5C77A]/30 bg-[#F5C77A]/10 px-3 py-1 text-sm font-medium text-[#F5C77A] backdrop-blur-md">
              <Sparkles className="mr-2 h-4 w-4 text-[#F5C77A]" />
              Daily Cosmic Guidance
            </span>
          </div>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-indigo-200/80 md:text-xl font-light">
            <i>
              Your life has a rhythm written in the stars. Let's discover it
              together.
            </i>
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-white px-10 font-medium text-purple-900 transition-all hover:bg-[#F5C77A] hover:text-[#2d1b4e] hover:shadow-[0_0_30px_rgba(245,199,122,0.5)]"
            >
              <span className="mr-2">Register Now</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 opacity-0 transition-opacity duration-500 group-hover:opacity-10" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
