import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface ZodiacCardProps {
  sign: string;
  date: string;
  element: string;
  traits: string[];
  icon?: React.ReactNode;
  delay?: number;
  onClick?: () => void;
  rulingPlanet?: string;
  coreTraits?: string;
  loveStyle?: string;
  careerVibe?: string;
  funFact?: string;
}

export const ZodiacCard: React.FC<ZodiacCardProps> = ({ sign, date, element, traits, icon, delay = 0, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border border-purple-800/50 bg-[#2d1b4e]/40 p-6 backdrop-blur-sm transition-all duration-500 hover:border-[#F5C77A]/50 hover:bg-[#3d2466]/60 hover:shadow-[0_0_30px_-5px_rgba(245,199,122,0.3)] ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-purple-600/20 blur-2xl transition-all group-hover:bg-[#F5C77A]/20" />
      
      {/* Pulse Effect */}
      <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <motion.div 
           className="absolute inset-0 bg-[#F5C77A]/5"
           animate={{ opacity: [0, 0.1, 0] }}
           transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 text-purple-200 ring-1 ring-purple-500/30 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:ring-[#F5C77A]/50 group-hover:text-[#F5C77A]">
          {icon || <Star className="h-8 w-8" />}
        </div>
        
        <h3 className="mb-1 text-2xl font-serif font-bold text-white group-hover:text-[#F5C77A] transition-colors duration-300">{sign}</h3>
        <span className="mb-3 text-xs font-medium uppercase tracking-wider text-purple-300/70 group-hover:text-[#F5C77A]/80">{date}</span>
        
        <div className="mb-4 inline-flex items-center rounded-full bg-purple-900/30 px-3 py-1 text-xs font-medium text-purple-200 group-hover:bg-[#F5C77A]/10 group-hover:text-[#F5C77A]">
          Element: {element}
        </div>
        
        <p className="text-sm leading-relaxed text-indigo-200/80 group-hover:text-indigo-100">
          {traits.join(' • ')}
        </p>
      </div>
    </motion.div>
  );
};
