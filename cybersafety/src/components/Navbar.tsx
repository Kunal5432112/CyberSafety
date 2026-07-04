import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Search, Moon, User, Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Importance", href: "#matters" },
    { label: "Threats", href: "#threats" },
    { label: "Safety Tips", href: "#tips" },
    { label: "Tools", href: "#tools" },
    { label: "Plan", href: "#timeline" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenu(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050816]/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={(e) => handleScrollTo(e as any, '#hero')}>
          <div className="relative">
            <div className="absolute inset-0 bg-[#00D4FF] blur-md opacity-50 rounded-full" />
            <Shield className="w-8 h-8 text-[#00D4FF] relative z-10" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">CyberSafety</span>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <button onClick={(e) => handleScrollTo(e as any, '#tools')} className="relative group px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all overflow-hidden cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] opacity-0 group-hover:opacity-20 transition-opacity" />
            <span className="relative text-sm font-semibold text-white">Get Started</span>
          </button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#050816]/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-base font-medium text-slate-300 hover:text-white p-2"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
