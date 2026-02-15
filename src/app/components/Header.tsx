import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Calendar } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { PanchangModal } from './PanchangModal';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface HeaderProps {
  googleFormUrl: string;
}

export const Header: React.FC<HeaderProps> = ({ googleFormUrl }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [panchangOpen, setPanchangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-40 w-full transition-all duration-300",
          isScrolled ? "bg-[#130b2b]/95 backdrop-blur-xl border-b border-white/10 py-3" : "bg-[#130b2b]/60 backdrop-blur-lg py-5"
        )}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-white">BhavishyaDarshan</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            <a 
              href="#home" 
              onClick={(e) => handleScrollTo(e, 'home')}
              className="text-base font-medium text-indigo-200/80 transition-colors hover:text-[#F5C77A] cursor-pointer"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleScrollTo(e, 'about')}
              className="text-base font-medium text-indigo-200/80 transition-colors hover:text-[#F5C77A] cursor-pointer"
            >
              About
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="text-base font-medium text-indigo-200/80 transition-colors hover:text-[#F5C77A] cursor-pointer"
            >
              Contact Us
            </a>
            <button 
              onClick={() => setPanchangOpen(true)}
              className="flex items-center gap-2 text-base font-medium text-indigo-200/80 transition-colors hover:text-[#F5C77A] cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Panchang
            </button>
          </nav>

          <div className="hidden md:block">
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 px-6 py-2 text-sm font-medium text-white ring-1 ring-inset ring-white/20 transition-all hover:bg-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              Register Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="rounded-md p-2 text-indigo-200 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#130b2b] border-b border-white/10 p-4 md:hidden shadow-xl">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#home" 
                className="text-base font-medium text-indigo-200 hover:text-white cursor-pointer" 
                onClick={(e) => handleScrollTo(e, 'home')}
              >
                Home
              </a>
              <a 
                href="#about" 
                className="text-base font-medium text-indigo-200 hover:text-white cursor-pointer" 
                onClick={(e) => handleScrollTo(e, 'about')}
              >
                About
              </a>
              <a 
                href="#contact" 
                className="text-base font-medium text-indigo-200 hover:text-white cursor-pointer" 
                onClick={(e) => handleScrollTo(e, 'contact')}
              >
                Contact Us
              </a>
              <button 
                onClick={() => {
                  setPanchangOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-base font-medium text-indigo-200 hover:text-white w-full text-left"
              >
                <Calendar className="h-4 w-4" />
                Panchang
              </button>
              <a
                href={googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full rounded-md bg-purple-600 py-3 text-center font-medium text-white"
              >
                Register Now
              </a>
            </nav>
          </div>
        )}
      </header>
      
      <PanchangModal isOpen={panchangOpen} onClose={() => setPanchangOpen(false)} />
    </>
  );
};
