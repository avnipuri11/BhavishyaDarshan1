import React, { useState } from 'react';
import { ZodiacCard } from './ZodiacCard';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  CircleDot, 
  Users, 
  Moon, 
  Sun, 
  Flower2, 
  Scale, 
  Zap, 
  ArrowUpRight, 
  Mountain, 
  Waves, 
  Fish,
  X,
  Star,
  Heart,
  Briefcase,
  Sparkles,
  Globe
} from 'lucide-react';

const zodiacData = [
  {
    sign: 'Aries',
    date: 'Mar 21 - Apr 19',
    element: 'Fire',
    traits: ['Courageous', 'Determined', 'Confident'],
    icon: <Flame className="h-8 w-8" />,
    rulingPlanet: "Mars",
    coreTraits: "Bold, ambitious, and ready to lead the charge.",
    loveStyle: "Passionate, direct, and loves the chase.",
    careerVibe: "Entrepreneur, athlete, or anything high-energy.",
    funFact: "Aries is the first sign, marking the astrological new year!"
  },
  {
    sign: 'Taurus',
    date: 'Apr 20 - May 20',
    element: 'Earth',
    traits: ['Reliable', 'Patient', 'Practical'],
    icon: <CircleDot className="h-8 w-8" />,
    rulingPlanet: "Venus",
    coreTraits: "Reliable, patient, and a lover of luxury.",
    loveStyle: "Sensual, loyal, and appreciates stability.",
    careerVibe: "Finance, chef, or anything grounding and steady.",
    funFact: "Taurus rules the throat, often giving them great singing voices."
  },
  {
    sign: 'Gemini',
    date: 'May 21 - Jun 20',
    element: 'Air',
    traits: ['Adaptable', 'Outgoing', 'Intelligent'],
    icon: <Users className="h-8 w-8" />,
    rulingPlanet: "Mercury",
    coreTraits: "Adaptable, curious, and the life of the party.",
    loveStyle: "Playful, communicative, and needs mental stimulation.",
    careerVibe: "Journalist, marketing, or anything fast-paced.",
    funFact: "Geminis are known for having 'dual' personalities."
  },
  {
    sign: 'Cancer',
    date: 'Jun 21 - Jul 22',
    element: 'Water',
    traits: ['Intuitive', 'Emotional', 'Protective'],
    icon: <Moon className="h-8 w-8" />,
    rulingPlanet: "Moon",
    coreTraits: "Intuitive, nurturing, and deeply emotional.",
    loveStyle: "Protective, deep, and seeks emotional security.",
    careerVibe: "Teacher, therapist, or anything care-focused.",
    funFact: "Cancer is the only sign ruled by the Moon."
  },
  {
    sign: 'Leo',
    date: 'Jul 23 - Aug 22',
    element: 'Fire',
    traits: ['Generous', 'Warm-hearted', 'Creative'],
    icon: <Sun className="h-8 w-8" />,
    rulingPlanet: "Sun",
    coreTraits: "Charismatic, generous, and born to shine.",
    loveStyle: "Dramatic, warm, and loves grand gestures.",
    careerVibe: "Actor, CEO, or creative director.",
    funFact: "Leos govern the heart and spine."
  },
  {
    sign: 'Virgo',
    date: 'Aug 23 - Sep 22',
    element: 'Earth',
    traits: ['Analytical', 'Kind', 'Hardworking'],
    icon: <Flower2 className="h-8 w-8" />,
    rulingPlanet: "Mercury",
    coreTraits: "Analytical, practical, and detail-oriented.",
    loveStyle: "Devoted, helpful, and shows love through acts of service.",
    careerVibe: "Editor, data analyst, or healthcare professional.",
    funFact: "Virgos are the most observant sign of the zodiac."
  },
  {
    sign: 'Libra',
    date: 'Sep 23 - Oct 22',
    element: 'Air',
    traits: ['Cooperative', 'Diplomatic', 'Gracious'],
    icon: <Scale className="h-8 w-8" />,
    rulingPlanet: "Venus",
    coreTraits: "Diplomatic, charming, and seeks balance.",
    loveStyle: "Romantic, flirtatious, and loves partnership.",
    careerVibe: "Lawyer, artist, or mediator.",
    funFact: "Libra is the only inanimate object (the scales) in the zodiac."
  },
  {
    sign: 'Scorpio',
    date: 'Oct 23 - Nov 21',
    element: 'Water',
    traits: ['Resourceful', 'Brave', 'Passionate'],
    icon: <Zap className="h-8 w-8" />,
    rulingPlanet: "Mars & Pluto",
    coreTraits: "Intense, mysterious, and incredibly resilient.",
    loveStyle: "Deep, transformative, and fiercely loyal.",
    careerVibe: "Investigator, surgeon, or psychologist.",
    funFact: "Scorpios are known for their piercing gaze."
  },
  {
    sign: 'Sagittarius',
    date: 'Nov 22 - Dec 21',
    element: 'Fire',
    traits: ['Generous', 'Idealistic', 'Humorous'],
    icon: <ArrowUpRight className="h-8 w-8" />,
    rulingPlanet: "Jupiter",
    coreTraits: "Optimistic, adventurous, and philosophical.",
    loveStyle: "Free-spirited, fun, and needs personal space.",
    careerVibe: "Travel writer, professor, or entrepreneur.",
    funFact: "The symbol is a centaur, half-man and half-horse."
  },
  {
    sign: 'Capricorn',
    date: 'Dec 22 - Jan 19',
    element: 'Earth',
    traits: ['Responsible', 'Disciplined', 'Self-control'],
    icon: <Mountain className="h-8 w-8" />,
    rulingPlanet: "Saturn",
    coreTraits: "Disciplined, ambitious, and master planner.",
    loveStyle: "Committed, traditional, and values longevity.",
    careerVibe: "CEO, architect, or manager.",
    funFact: "Capricorn is represented by the Sea-Goat."
  },
  {
    sign: 'Aquarius',
    date: 'Jan 20 - Feb 18',
    element: 'Air',
    traits: ['Progressive', 'Original', 'Independent'],
    icon: <Waves className="h-8 w-8" />,
    rulingPlanet: "Saturn & Uranus",
    coreTraits: "Innovative, independent, and humanitarian.",
    loveStyle: "Intellectual, unconventional, and values friendship first.",
    careerVibe: "Scientist, inventor, or social activist.",
    funFact: "Aquarius is actually an Air sign, not a Water sign!"
  },
  {
    sign: 'Pisces',
    date: 'Feb 19 - Mar 20',
    element: 'Water',
    traits: ['Compassionate', 'Artistic', 'Intuitive'],
    icon: <Fish className="h-8 w-8" />,
    rulingPlanet: "Jupiter & Neptune",
    coreTraits: "Compassionate, artistic, and a dreamer.",
    loveStyle: "Soulful, romantic, and seeks a spiritual connection.",
    careerVibe: "Artist, musician, or healer.",
    funFact: "Pisces is the last sign, absorbing lessons from all others."
  },
];

export const ZodiacGrid: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<typeof zodiacData[0] | null>(null);

  return (
    <>
      <section className="container mx-auto px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-serif font-bold text-white md:text-4xl">Choose Your Sign</h2>
          <p className="mx-auto max-w-2xl text-indigo-200/70">
            Discover what the stars have aligned for you. Select your zodiac sign to reveal your cosmic path.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {zodiacData.map((data, index) => (
            <ZodiacCard 
              key={data.sign} 
              {...data} 
              delay={index * 0.1} 
              onClick={() => setSelectedSign(data)}
            />
          ))}
        </div>
      </section>

      {/* Zodiac Detail Modal */}
      <AnimatePresence>
        {selectedSign && (
          <motion.div
            key="modal-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          >
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSign(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="content"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-2xl border border-purple-500/30 bg-[#1a0b2e] p-8 shadow-2xl"
            >
                {/* Background decoration */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F5C77A]/10 blur-3xl" />

                <div className="relative z-10">
                  <button
                    onClick={() => setSelectedSign(null)}
                    className="absolute right-0 top-0 rounded-full p-2 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>

                  <div className="flex flex-col items-center text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 text-[#F5C77A] ring-1 ring-[#F5C77A]/30 shadow-[0_0_30px_rgba(245,199,122,0.2)]">
                      {selectedSign.icon}
                    </div>
                    
                    <h3 className="mb-2 font-serif text-3xl font-bold text-white">{selectedSign.sign}</h3>
                    <p className="mb-6 text-sm font-medium uppercase tracking-widest text-purple-300">{selectedSign.date}</p>
                    
                    <div className="mb-8 flex flex-wrap justify-center gap-2">
                      <span className="rounded-full bg-purple-900/40 px-3 py-1 text-xs text-purple-200 border border-purple-500/20">
                        Element: {selectedSign.element}
                      </span>
                      {selectedSign.traits.map(trait => (
                        <span key={trait} className="rounded-full bg-indigo-900/40 px-3 py-1 text-xs text-indigo-200 border border-indigo-500/20">
                          {trait}
                        </span>
                      ))}
                    </div>

                    <div className="grid w-full gap-4 text-left">
                      {/* Ruling Planet */}
                      <div className="group rounded-xl bg-white/5 p-4 border border-white/5 hover:border-white/10 transition-colors">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C77A] uppercase tracking-wider">
                          <Globe className="h-4 w-4" /> Ruling Planet
                        </h4>
                        <p className="text-indigo-100/90 text-sm md:text-base">
                          {selectedSign.rulingPlanet}
                        </p>
                      </div>

                      {/* Core Traits */}
                      <div className="group rounded-xl bg-white/5 p-4 border border-white/5 hover:border-white/10 transition-colors">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C77A] uppercase tracking-wider">
                          <Star className="h-4 w-4" /> Core Traits
                        </h4>
                        <p className="text-indigo-100/90 text-sm md:text-base">
                          {selectedSign.coreTraits}
                        </p>
                      </div>

                      {/* Love Style */}
                      <div className="group rounded-xl bg-white/5 p-4 border border-white/5 hover:border-white/10 transition-colors">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C77A] uppercase tracking-wider">
                          <Heart className="h-4 w-4" /> Love Style
                        </h4>
                        <p className="text-indigo-100/90 text-sm md:text-base">
                          {selectedSign.loveStyle}
                        </p>
                      </div>

                      {/* Career Vibe */}
                      <div className="group rounded-xl bg-white/5 p-4 border border-white/5 hover:border-white/10 transition-colors">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C77A] uppercase tracking-wider">
                          <Briefcase className="h-4 w-4" /> Career Vibe
                        </h4>
                        <p className="text-indigo-100/90 text-sm md:text-base">
                          {selectedSign.careerVibe}
                        </p>
                      </div>

                      {/* Fun Fact */}
                      <div className="group rounded-xl bg-gradient-to-br from-purple-900/20 to-indigo-900/20 p-4 border border-purple-500/20 hover:border-purple-500/30 transition-colors">
                        <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#F5C77A] uppercase tracking-wider">
                          <Sparkles className="h-4 w-4" /> Fun Fact
                        </h4>
                        <p className="text-indigo-100/90 text-sm md:text-base italic">
                          "{selectedSign.funFact}"
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
