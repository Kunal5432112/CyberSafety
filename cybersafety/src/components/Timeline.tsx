import { motion } from 'motion/react';
import { ArrowRight, Key, ShieldCheck, RefreshCw, GlobeLock, Eye } from 'lucide-react';

const steps = [
  { title: "Create Strong Password", icon: Key },
  { title: "Enable MFA", icon: ShieldCheck },
  { title: "Update Devices", icon: RefreshCw },
  { title: "Browse Securely", icon: GlobeLock },
  { title: "Stay Alert", icon: Eye },
];

export function Timeline() {
  return (
    <section id="timeline" className="py-32 relative z-10 bg-white/[0.01] border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Your Action Plan</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">Follow these essential steps to ensure your digital safety today.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 relative max-w-5xl mx-auto px-4">
          {/* Connecting line Desktop */}
          <div className="absolute top-[32px] left-8 w-[calc(100%-64px)] h-[1px] bg-white/10 hidden md:block z-0" />
          <motion.div
            className="absolute top-[32px] left-8 h-[1px] bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] hidden md:block z-0 shadow-[0_0_10px_#00D4FF]"
            initial={{ width: "0%" }}
            whileInView={{ width: "calc(100%-64px)" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center w-full md:w-32 group"
            >
              <div className="w-16 h-16 bg-[#050816] border border-white/20 rounded-full flex items-center justify-center mb-6 shadow-xl text-slate-300 shrink-0 relative group-hover:border-[#00D4FF] group-hover:text-[#00D4FF] transition-all">
                <step.icon className="w-6 h-6" strokeWidth={1.5} />
                {i < steps.length - 1 && (
                   <div className="md:hidden absolute -bottom-10 text-white/20">
                     <ArrowRight className="w-6 h-6 rotate-90" />
                   </div>
                )}
              </div>
              <span className="font-medium text-white text-center text-sm">{step.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
