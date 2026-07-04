import { motion } from 'motion/react';
import { CheckCircle2, Laptop, Shield } from 'lucide-react';

const checklist = [
  "Use Strong, Unique Passwords",
  "Enable Multi-Factor Authentication",
  "Keep Software & Systems Updated",
  "Avoid Suspicious Links & Attachments",
  "Backup Important Files Regularly"
];

export function TipsSection() {
  return (
    <section id="tips" className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left Illustration */}
        <div className="relative h-[450px] glass-card rounded-3xl flex items-center justify-center overflow-hidden border border-white/10 glow-border">
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <Laptop className="w-56 h-56 text-slate-700/50" strokeWidth={0.5} />
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-[#00D4FF] to-[#3B82F6] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.4)]"
            >
              <Shield className="w-12 h-12 text-white" />
            </motion.div>
          </motion.div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/20 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00D4FF]/20 rounded-full blur-[80px] pointer-events-none" />
        </div>

        {/* Right Checklist */}
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-10 tracking-tight">Essential Safety Tips</h2>
          <div className="space-y-4">
            {checklist.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 glass-card p-5 rounded-2xl hover:bg-white/5 transition-all group"
              >
                <div className="p-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 group-hover:bg-[#00D4FF]/20 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <span className="text-lg text-slate-300 font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
