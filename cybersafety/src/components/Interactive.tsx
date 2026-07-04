import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, ShieldAlert, Key, Mail, AlertCircle } from 'lucide-react';

export function InteractiveFeatures() {
  return (
    <section id="tools" className="py-24 relative z-10 bg-white/[0.01] border-y border-white/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Interactive Tools</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">Test your knowledge and practice secure habits safely.</p>
        </div>
        <div className="space-y-8">
          <motion.div whileHover={{ scale: 1.01 }} className="glass-card rounded-3xl p-8 lg:p-12 transition-all duration-300">
             <PasswordChecker />
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.01 }} className="glass-card rounded-3xl p-8 lg:p-12 transition-all duration-300">
             <EmailDemo />
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.01 }} className="glass-card rounded-3xl p-8 lg:p-12 transition-all duration-300">
             <CyberQuiz />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PasswordChecker() {
  const [password, setPassword] = useState('');

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  let strength = "Weak";
  let color = "bg-rose-500";
  let textColor = "text-rose-400";
  let borderColor = "border-rose-500/50";

  if (score === 0) { strength = "None"; color = "bg-white/10"; textColor = "text-slate-500"; borderColor = "border-white/10"; }
  else if (score < 3) { strength = "Weak"; color = "bg-rose-500"; }
  else if (score === 3) { strength = "Medium"; color = "bg-amber-500"; textColor = "text-amber-400"; borderColor = "border-amber-500/50"; }
  else if (score === 4) { strength = "Strong"; color = "bg-[#00D4FF]"; textColor = "text-[#00D4FF]"; borderColor = "border-[#00D4FF]/50"; }

  return (
    <div>
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white">
          <Key className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Password Strength Checker</h3>
          <p className="text-slate-400 text-sm mt-1">Evaluated locally on your device.</p>
        </div>
      </div>

      <input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter a password..."
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] transition-all mb-8 placeholder:text-slate-600"
      />

      <div className="mb-8 flex gap-2 h-1.5">
        <motion.div className={`h-full rounded-full flex-1 ${score >= 1 ? color : 'bg-white/5'}`} layout transition={{ duration: 0.3 }} />
        <motion.div className={`h-full rounded-full flex-1 ${score >= 2 ? color : 'bg-white/5'}`} layout transition={{ duration: 0.3 }} />
        <motion.div className={`h-full rounded-full flex-1 ${score >= 3 ? color : 'bg-white/5'}`} layout transition={{ duration: 0.3 }} />
        <motion.div className={`h-full rounded-full flex-1 ${score >= 4 ? color : 'bg-white/5'}`} layout transition={{ duration: 0.3 }} />
      </div>

      <div className="flex items-center justify-between mb-8">
        <span className="text-slate-400 font-medium text-sm uppercase tracking-widest">Strength</span>
        <motion.span
          key={strength}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`font-semibold ${textColor} px-4 py-1.5 rounded-full border ${borderColor} bg-white/5 text-sm`}
        >
          {strength}
        </motion.span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 text-sm font-medium">
        <div className={`flex items-center gap-3 ${hasLength ? 'text-[#00D4FF]' : 'text-slate-500'}`}>
          {hasLength ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />} 8+ Characters
        </div>
        <div className={`flex items-center gap-3 ${hasUpper ? 'text-[#00D4FF]' : 'text-slate-500'}`}>
          {hasUpper ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />} Uppercase Letter
        </div>
        <div className={`flex items-center gap-3 ${hasNumber ? 'text-[#00D4FF]' : 'text-slate-500'}`}>
          {hasNumber ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />} Number
        </div>
        <div className={`flex items-center gap-3 ${hasSpecial ? 'text-[#00D4FF]' : 'text-slate-500'}`}>
          {hasSpecial ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />} Special Character
        </div>
      </div>
    </div>
  );
}

function EmailDemo() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white">
          <Mail className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Phishing Email Detector</h3>
          <p className="text-slate-400 text-sm mt-1">Hover over elements to spot the fake.</p>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
          <motion.div className="bg-white/5 text-slate-300 p-8 rounded-2xl border border-white/10 border-t-4 border-t-rose-500 group cursor-crosshair relative overflow-hidden">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h4 className="font-semibold text-lg text-white">PayPaI Support</h4>
                <p className="text-xs text-slate-500 flex flex-col xl:flex-row xl:items-center gap-2 mt-1">
                  security@paypal-update-account.com
                  <span className="text-rose-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30 w-max">← Fake Domain</span>
                </p>
              </div>
            </div>
            <h5 className="text-xl font-semibold mb-4 text-white">Urgent: Your account is restricted</h5>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm">
              Dear Customer,<br/><br/>
              We have <span className="group-hover:bg-rose-500/20 group-hover:text-rose-300 transition-colors rounded px-1">detcted</span> unusual activity on your account. Please click the link below to verify your identity immediatly or your account will be <span className="group-hover:bg-rose-500/20 group-hover:text-rose-300 transition-colors rounded px-1">permanently suspended</span>.
            </p>
            <div className="text-center group-hover:animate-pulse">
              <button className="bg-[#3B82F6] text-white px-8 py-3 rounded-full font-semibold cursor-pointer shadow-lg shadow-blue-500/20">Verify Now</button>
              <p className="text-xs text-slate-500 mt-4 break-all flex flex-col items-center gap-2">
                http://secure-login-paypal.free-web-host.info 
                <span className="text-rose-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-rose-500/10 px-2 py-1 rounded border border-rose-500/30 w-max">← Phishing URL</span>
              </p>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-rose-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" /> Threat Detected
            </div>
          </motion.div>

          <motion.div className="bg-white/5 text-slate-300 p-8 rounded-2xl border border-white/10 border-t-4 border-t-emerald-500 group cursor-crosshair relative overflow-hidden">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-semibold text-lg text-white">PayPal Support</h4>
                <p className="text-xs text-slate-500 mt-1">service@paypal.com</p>
              </div>
            </div>
            <h5 className="text-xl font-semibold mb-4 text-white">Recent activity on your account</h5>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm">
              Dear John Doe,<br/><br/>
              We noticed a new login to your PayPal account from a new device. If this was you, no further action is required. If you don't recognize this activity, please log in to your account by typing paypal.com in your browser.
            </p>
            <div className="text-center mt-12 border-t border-white/10 pt-6">
              <p className="text-xs text-slate-500">We will never ask for your password in an email.</p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-emerald-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-sm">
              <CheckCircle className="w-5 h-5 shrink-0" /> Safe: Verified Sender
            </div>
          </motion.div>
      </div>
    </div>
  )
}

const quizQuestions = [
  { q: "You receive an unexpected email with a link to reset your bank password. What should you do?", options: ["Click the link to reset immediately", "Ignore it and log in directly through the bank's official app", "Forward it to friends"], a: 1 },
  { q: "Which characteristic makes a password strong?", options: ["It uses a familiar name (e.g., dog's name)", "It is at least 12 characters long and uses a mix of symbols, numbers, and letters", "It is easy to type quickly"], a: 1 },
  { q: "What is Multi-Factor Authentication (MFA)?", options: ["A method to encrypt emails", "Using two or more different forms of identification to log in", "A new type of firewall"], a: 1 },
];

function CyberQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index: number) => {
    if (index === quizQuestions[current].a) setScore(score + 1);
    if (current + 1 < quizQuestions.length) setCurrent(current + 1);
    else setShowResult(true);
  };

  const reset = () => { setCurrent(0); setScore(0); setShowResult(false); };

  return (
    <div>
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Cyber Safety Quiz</h3>
          <p className="text-slate-400 text-sm mt-1">Test your cybersecurity knowledge.</p>
        </div>
      </div>
      
      <div className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10 min-h-[400px] flex items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
          {showResult ? (
            <motion.div key="result" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="text-center w-full z-10">
              <div className="w-20 h-20 bg-[#00D4FF]/10 border border-[#00D4FF]/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldAlert className="w-10 h-10 text-[#00D4FF]" />
              </div>
              <h4 className="text-3xl font-bold text-white mb-3">Quiz Complete!</h4>
              <p className="text-lg text-slate-400 mb-8">You scored <span className="text-white font-bold">{score}</span> out of {quizQuestions.length}</p>
              <button onClick={reset} className="bg-white/10 border border-white/20 hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold transition-all cursor-pointer">
                Try Again
              </button>
            </motion.div>
          ) : (
            <motion.div key={current} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="w-full max-w-2xl mx-auto z-10">
              <p className="text-[#00D4FF] font-medium text-sm tracking-widest uppercase mb-4">Question {current + 1} of {quizQuestions.length}</p>
              <h4 className="text-xl md:text-2xl font-medium mb-8 text-white leading-relaxed">{quizQuestions[current].q}</h4>
              <div className="space-y-4">
                {quizQuestions[current].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className="block w-full p-5 rounded-xl border border-white/10 bg-white/5 hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/10 transition-all text-slate-300 font-medium text-left shadow-sm cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          </AnimatePresence>
      </div>
    </div>
  )
}
