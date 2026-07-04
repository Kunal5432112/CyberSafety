import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

function Counter({ value, duration = 2 }: { value: number, duration?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = value / (duration * 60); 
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export function StatsSection() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -5 }} className="glass-card p-10 rounded-3xl text-center transition-transform">
            <h3 className="text-6xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"><Counter value={97} />%</h3>
            <p className="text-slate-400 font-medium">People use weak passwords</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="glass-card p-10 rounded-3xl text-center transition-transform relative glow-border">
            <h3 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] mb-4"><Counter value={68} />%</h3>
            <p className="text-slate-400 font-medium">Cyber attacks begin with phishing</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="glass-card p-10 rounded-3xl text-center transition-transform">
            <h3 className="text-6xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"><Counter value={80} />%</h3>
            <p className="text-slate-400 font-medium">Breaches involve human mistakes</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
