import { motion } from 'motion/react';
import { Fish, Bug, Key, Globe, UserX, MessageSquareWarning } from 'lucide-react';

const threats = [
  { id: 1, title: 'Phishing', desc: 'Deceptive emails trying to steal credentials.', icon: Fish, color: 'text-[#00D4FF]' },
  { id: 2, title: 'Malware', desc: 'Malicious software harming your system.', icon: Bug, color: 'text-rose-400' },
  { id: 3, title: 'Ransomware', desc: 'Locks your files and demands payment.', icon: Key, color: 'text-amber-400' },
  { id: 4, title: 'Fake Websites', desc: 'Fraudulent sites mimicking real brands.', icon: Globe, color: 'text-[#3B82F6]' },
  { id: 5, title: 'Identity Theft', desc: 'Stealing personal info to commit fraud.', icon: UserX, color: 'text-[#7C3AED]' },
  { id: 6, title: 'Social Engineering', desc: 'Manipulating people to give up info.', icon: MessageSquareWarning, color: 'text-orange-400' },
];

export function ThreatsSection() {
  return (
    <section id="threats" className="py-24 relative z-10 bg-white/[0.02] border-y border-white/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Common Online Threats</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">Awareness is the first line of defense. Know the tactics attackers use.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {threats.map((threat, i) => (
            <motion.div
              key={threat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                  <threat.icon className={`w-6 h-6 ${threat.color}`} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-white">{threat.title}</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{threat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
