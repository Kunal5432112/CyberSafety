import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Shield, Lock, Cloud, Smartphone, Laptop, Fingerprint, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const smx = useSpring(mouseX, springConfig);
  const smy = useSpring(mouseY, springConfig);
  
  const tx1 = useTransform(smx, [0, window.innerWidth], [-20, 20]);
  const ty1 = useTransform(smy, [0, window.innerHeight], [-20, 20]);
  const tx2 = useTransform(smx, [0, window.innerWidth], [30, -30]);
  const ty2 = useTransform(smy, [0, window.innerHeight], [30, -30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[10%] w-[500px] h-[500px] bg-[#00D4FF]/10 rounded-full blur-[150px]" />
        
        {/* Mouse interactive glow */}
        <div 
          className="absolute w-[600px] h-[600px] bg-[#3B82F6]/10 rounded-full blur-[100px] transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)` }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              Secure Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#3B82F6] to-[#7C3AED]">
                Digital World
              </span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed font-light"
          >
            Protect yourself from cyber threats, online scams, phishing attacks and data breaches with modern cybersecurity awareness.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut", staggerChildren: 0.2 }}
            className="flex flex-col sm:flex-row flex-wrap gap-5 mb-12"
          >
            {/* Primary Button */}
            <motion.button 
              onClick={() => {
                const element = document.querySelector('#threats');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative group overflow-hidden bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] text-white px-8 py-4 rounded-full font-semibold shadow-[0_0_40px_rgba(0,212,255,0.3)] transition-all cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative flex items-center justify-center gap-2">
                Get Started
              </span>
            </motion.button>
            
            {/* Secondary Button */}
            <motion.button 
              onClick={() => {
                const element = document.querySelector('#tools');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group glass-card text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-white/5 transition-all cursor-pointer border border-white/10"
            >
              Explore Resources
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap gap-6 items-center text-sm font-medium text-slate-300"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00D4FF]" />
              Safe Browsing
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
              Privacy Protection
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#7C3AED]" />
              Trusted Security
            </div>
          </motion.div>
        </div>

        {/* Right Side: Premium Illustration */}
        <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center perspective-[1000px]">
          
          {/* Main Shield Hologram */}
          <motion.div 
            style={{ x: tx1, y: ty1 }}
            className="absolute z-30"
          >
            <motion.div
              animate={{ y: [-15, 15, -15], rotateY: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/20 to-[#3B82F6]/20 rounded-full blur-2xl" />
              <div className="glass-card w-full h-full rounded-3xl flex items-center justify-center border border-white/10 glow-border relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent animate-[scan_3s_linear_infinite]" />
                <Shield className="w-32 h-32 text-[#00D4FF] drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" strokeWidth={1} />
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Device Nodes */}
          <motion.div 
            style={{ x: tx2, y: ty2 }}
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute top-[10%] right-[15%] z-40 glass-card p-4 rounded-2xl border border-white/10 shadow-2xl"
          >
            <Laptop className="w-8 h-8 text-[#3B82F6]" />
            <div className="absolute -inset-1 bg-[#3B82F6]/20 blur-md rounded-2xl -z-10" />
          </motion.div>

          <motion.div 
            style={{ x: tx1, y: ty2 }}
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-[20%] left-[10%] z-40 glass-card p-4 rounded-2xl border border-white/10 shadow-2xl"
          >
            <Smartphone className="w-8 h-8 text-[#7C3AED]" />
            <div className="absolute -inset-1 bg-[#7C3AED]/20 blur-md rounded-2xl -z-10" />
          </motion.div>

          <motion.div 
            style={{ x: tx2, y: ty1 }}
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5.5, repeat: Infinity, delay: 1.5 }}
            className="absolute top-[30%] left-[5%] z-20 glass-card p-3 rounded-2xl border border-white/10"
          >
            <Cloud className="w-6 h-6 text-slate-300" />
          </motion.div>

          <motion.div 
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            className="absolute bottom-[10%] right-[20%] z-20 glass-card p-4 rounded-full border border-white/10 flex items-center justify-center glow-border"
          >
            <Fingerprint className="w-8 h-8 text-[#00D4FF]" strokeWidth={1.5} />
          </motion.div>

          {/* Connection Lines & Rings */}
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <motion.div 
              animate={{ rotateZ: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full border border-white/5 border-dashed"
            />
            <motion.div 
              animate={{ rotateZ: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full border border-white/5"
            >
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#00D4FF] rounded-full shadow-[0_0_10px_#00D4FF]" />
              <div className="absolute bottom-1/4 right-0 w-2 h-2 bg-[#7C3AED] rounded-full shadow-[0_0_10px_#7C3AED]" />
            </motion.div>
          </div>
          
          {/* Data Particles */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-[#00D4FF] rounded-full shadow-[0_0_8px_#00D4FF] z-20"
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 300],
                y: [0, (Math.random() - 0.5) * 300]
              }}
              transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.8 }}
            />
          ))}

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-sm"
      >
        <span className="uppercase tracking-widest text-[10px]">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-8 bg-gradient-to-b from-slate-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
