import { motion } from 'motion/react';
import { ShieldCheck, CreditCard, Users, Building2 } from 'lucide-react';

const reasons = [
  { icon: ShieldCheck, title: "Protect Personal Data", desc: "Keep your private information secure from unauthorized access.", color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10", border: "border-[#00D4FF]/20" },
  { icon: CreditCard, title: "Prevent Financial Fraud", desc: "Safeguard your bank accounts and credit cards from scams.", color: "text-[#3B82F6]", bg: "bg-[#3B82F6]/10", border: "border-[#3B82F6]/20" },
  { icon: Users, title: "Safe Internet for Families", desc: "Create a secure digital environment for children and loved ones.", color: "text-[#7C3AED]", bg: "bg-[#7C3AED]/10", border: "border-[#7C3AED]/20" },
  { icon: Building2, title: "Secure Businesses", desc: "Protect company assets, customer data, and intellectual property.", color: "text-[#00D4FF]", bg: "bg-[#00D4FF]/10", border: "border-[#00D4FF]/20" },
];

export function Matters() {
  return (
    <section id="matters" className="py-24 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Why Cyber Safety Matters</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">Understanding the importance of digital security in our highly connected everyday lives.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${item.bg} border ${item.border} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
