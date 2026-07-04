import { Shield, ExternalLink, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 bg-white/[0.02] border-t border-white/10 pt-16 pb-8 overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00D4FF]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-400 mb-12">
        <div className="max-w-md">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-[#00D4FF]" />
            <span className="font-bold text-2xl text-white tracking-tight">CyberSafety</span>
          </div>
          <p className="text-sm leading-relaxed">
            Empowering individuals and businesses with the knowledge and tools to stay safe in the digital world.
          </p>
        </div>
        
        <div className="md:justify-self-end">
          <h4 className="font-semibold text-white mb-4">National Cyber Crime Reporting</h4>
          <div className="flex flex-col space-y-4">
            <a 
              href="https://cybercrime.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors group"
            >
              <div className="bg-[#00D4FF]/10 text-[#00D4FF] p-3 rounded-lg group-hover:bg-[#00D4FF]/20 transition-colors">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-white font-medium mb-0.5">Official Website</span>
                <span className="text-sm text-slate-400">cybercrime.gov.in</span>
              </div>
            </a>
            
            <a 
              href="https://cybercrime.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-red-500/10 border border-red-500/20 rounded-xl p-4 hover:bg-red-500/20 transition-colors group"
            >
              <div className="bg-red-500/20 text-red-500 p-3 rounded-lg group-hover:bg-red-500/30 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-white font-medium mb-0.5">Cyber Helpline</span>
                <span className="text-sm font-bold text-red-400">Dial 1930</span>
              </div>
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 border-t border-white/5 pt-8 flex justify-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} CyberSafe Awareness. All rights reserved.</p>
      </div>
    </footer>
  );
}
