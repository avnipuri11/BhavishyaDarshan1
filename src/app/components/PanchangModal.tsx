import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Sun, Moon, Clock, MapPin } from 'lucide-react';
import * as SunCalc from '../utils/suncalc';

interface PanchangModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TITHI_NAMES = [
  "Prathama", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", 
  "Shashti", "Saptami", "Ashtami", "Navami", "Dashami", 
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
  "Prathama", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", 
  "Shashti", "Saptami", "Ashtami", "Navami", "Dashami", 
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya"
];

const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", 
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", 
  "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", 
  "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", 
  "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", 
  "Uttara Bhadrapada", "Revati"
];

const YOGAS = [
  "Vishkumbha", "Priti", "Ayushman", "Saubhagya", "Shobhana", 
  "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda", 
  "Vriddhi", "Dhruva", "Vyaghata", "Harshan", "Vajra", 
  "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva", 
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", 
  "Indra", "Vaidhriti"
];

export const PanchangModal: React.FC<PanchangModalProps> = ({ isOpen, onClose }) => {
  const [panchangData, setPanchangData] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      calculatePanchang();
    }
  }, [isOpen]);

  const calculatePanchang = () => {
    try {
        const date = new Date();
        const lat = 28.6139; // New Delhi Coordinates
        const lng = 77.2090;
        
        // 1. Calculate Times (Sunrise/Sunset) using SunCalc
        const times = SunCalc.getTimes(date, lat, lng);
        
        // 2. Calculate Tithi (based on Moon Phase)
        const moonIllum = SunCalc.getMoonIllumination(date);
        const moonPhase = moonIllum.phase; // 0 to 1
        
        let tithiIndex = Math.floor(moonPhase * 30);
        if (tithiIndex >= 30) tithiIndex = 0;
        
        const paksha = moonPhase < 0.5 ? "Shukla Paksha" : "Krishna Paksha";
        const tithiName = TITHI_NAMES[tithiIndex] || "Unknown";
        
        // 3. Calculate Nakshatra (Approximate Sidereal Calculation)
        const startOfYear = new Date(date.getFullYear(), 0, 0);
        const diff = date.getTime() - startOfYear.getTime();
        const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        const daysSinceEquinox = dayOfYear - 80;
        const sunLongTropical = (daysSinceEquinox / 365.25) * 360;
        
        const ayanamsa = 24.0;
        const sunLongSidereal = (sunLongTropical - ayanamsa + 360) % 360;
        
        const moonAngle = moonPhase * 360;
        const moonLongSidereal = (sunLongSidereal + moonAngle) % 360;
        
        const nakshatraIndex = Math.floor(moonLongSidereal / (360 / 27));
        const nakshatraName = NAKSHATRAS[Math.abs(nakshatraIndex) % 27] || "Unknown";
        
        // 4. Calculate Yoga
        const yogaSum = (sunLongSidereal + moonLongSidereal) % 360;
        const yogaIndex = Math.floor(yogaSum / (360 / 27));
        const yogaName = YOGAS[Math.abs(yogaIndex) % 27] || "Unknown";

        // 5. Rahukaal (Fixed windows based on weekday)
        const dayOfWeek = date.getDay(); // 0 = Sunday
        const rahukaalTimes = [
          "04:30 PM - 06:00 PM", // Sun
          "07:30 AM - 09:00 AM", // Mon
          "03:00 PM - 04:30 PM", // Tue
          "12:00 PM - 01:30 PM", // Wed
          "01:30 PM - 03:00 PM", // Thu
          "10:30 AM - 12:00 PM", // Fri
          "09:00 AM - 10:30 AM"  // Sat
        ];

        setPanchangData({
          date: date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
          tithi: `${paksha} ${tithiName}`,
          nakshatra: nakshatraName,
          yoga: yogaName,
          sunrise: times.sunrise ? times.sunrise.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : "--:--",
          sunset: times.sunset ? times.sunset.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : "--:--",
          rahukaal: rahukaalTimes[dayOfWeek]
        });
    } catch (error) {
        console.error("Error calculating Panchang:", error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="panchang-container"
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
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-[#1a0b2e] p-6 shadow-2xl">
              {/* Background decoration */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-600/20 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#F5C77A]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-white">
                    <Calendar className="h-6 w-6 text-[#F5C77A]" />
                    Today's Panchang
                  </h3>
                  <button
                    onClick={onClose}
                    className="rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {panchangData ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg bg-white/5 p-3">
                      <span className="text-indigo-200">Date</span>
                      <span className="font-medium text-white">{panchangData.date}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-white/5 p-3">
                        <div className="mb-1 flex items-center gap-2 text-xs text-indigo-300">
                          <Moon className="h-3 w-3" /> Tithi
                        </div>
                        <div className="font-medium text-[#F5C77A] text-sm">{panchangData.tithi}</div>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <div className="mb-1 flex items-center gap-2 text-xs text-indigo-300">
                          <Sun className="h-3 w-3" /> Nakshatra
                        </div>
                        <div className="font-medium text-[#F5C77A] text-sm">{panchangData.nakshatra}</div>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <div className="mb-1 flex items-center gap-2 text-xs text-indigo-300">
                          <Clock className="h-3 w-3" /> Sunrise
                        </div>
                        <div className="font-medium text-white">{panchangData.sunrise}</div>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <div className="mb-1 flex items-center gap-2 text-xs text-indigo-300">
                          <Clock className="h-3 w-3" /> Sunset
                        </div>
                        <div className="font-medium text-white">{panchangData.sunset}</div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-red-500/10 p-3 border border-red-500/20">
                       <div className="mb-1 text-xs text-red-300 uppercase tracking-wider font-bold">Rahukaal (Inauspicious)</div>
                       <div className="font-medium text-red-200">{panchangData.rahukaal}</div>
                    </div>
                    
                    <div className="mt-4 flex flex-col items-center gap-1 text-center text-xs text-zinc-500">
                      <div className="flex items-center gap-1">
                         <MapPin className="h-3 w-3" />
                         Calculated for New Delhi, India
                      </div>
                      <div>Real-time astronomical calculation</div>
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center text-indigo-300">
                    Calculating cosmic positions...
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
