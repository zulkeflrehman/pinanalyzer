import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Eye, EyeOff, AlertTriangle, Fingerprint, Lock, Zap, Info, X, HelpCircle, Terminal, Calculator } from 'lucide-react';
import { analyzePIN, formatTime, VulnerabilityType } from './utils/security';

function getVulnerabilityMessage(type: VulnerabilityType) {
  switch (type) {
    case 'REPEATED': return 'Repeated characters detected (e.g. 1111). Extremely predictable.';
    case 'SEQUENTIAL': return 'Sequential pattern detected (e.g. 1234). Highly vulnerable.';
    case 'BIRTH_YEAR': return 'Birth year detected. Easily guessed via social engineering.';
    case 'KEYPAD_PATTERN': return 'Keypad shape pattern detected. Predictable physical swipe/type.';
    default: return 'Predictable sequence detected.';
  }
}

export default function App() {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMathModalOpen, setIsMathModalOpen] = useState(false);
  const [triesPerSecond, setTriesPerSecond] = useState(10000);
  const [lockoutTries, setLockoutTries] = useState(5);
  const [lockoutDurationSec, setLockoutDurationSec] = useState(60);

  const analysis = useMemo(() => analyzePIN(pin, triesPerSecond, lockoutTries, lockoutDurationSec), [pin, triesPerSecond, lockoutTries, lockoutDurationSec]);

  // Color mappings - darker cyber theme
  const strengthColor = 
    analysis.score < 30 ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.6)]' :
    analysis.score < 60 ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.6)]' :
    analysis.score < 85 ? 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]' : 
    'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]';

  const strengthText =
    analysis.score === 0 ? 'STATUS: AWAITING INPUT' :
    analysis.score < 30 ? 'STATUS: CRITICAL VULNERABILITY' :
    analysis.score < 60 ? 'STATUS: WEAK' :
    analysis.score < 85 ? 'STATUS: MODERATE' : 
    'STATUS: SECURE';

  const strengthTextColor =
    analysis.score === 0 ? 'text-neutral-600' :
    analysis.score < 30 ? 'text-red-500' :
    analysis.score < 60 ? 'text-amber-500' :
    analysis.score < 85 ? 'text-emerald-400' : 
    'text-cyan-500';

  return (
    <div className="min-h-screen bg-black text-neutral-300 font-sans flex items-center justify-center p-4 sm:p-8 selection:bg-cyan-500/30">
      {/* Secure Cyber Terminal Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden bg-[#000508] flex justify-center items-center">
        {/* Deep tech grid */}
        <div 
          className="absolute inset-0 opacity-[0.08]" 
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(34, 211, 238, 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.4) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: 'center center'
          }}
        />
        {/* Cryptographic dot matrix */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(rgba(34, 211, 238, 0.6) 1px, transparent 1px)`,
            backgroundSize: '10px 10px'
          }}
        />
        {/* Subtle radial glows */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-cyan-900/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#000508_80%)]" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Top Header / Info Bar (spans full width visually but flex row) */}
        <div className="lg:col-span-12 flex justify-between items-center mb-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-pulse">
              <Shield className="w-5 h-5" />
            </div>
            <h1 className="text-3xl font-display font-bold tracking-tight bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              PIN Vulnerability Analyzer
            </h1>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:bg-cyan-500/10 hover:text-cyan-400 text-neutral-400 text-sm transition-all shadow-sm backdrop-blur-sm"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">How it works</span>
            </button>
            <button 
              onClick={() => setIsMathModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:bg-purple-500/10 hover:text-purple-400 text-neutral-400 text-sm transition-all shadow-sm backdrop-blur-sm"
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Calculations</span>
            </button>
          </div>
        </div>

        {/* Left Column: Input and Primary Status */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          {/* Main Vault Card */}
          <div className="bg-neutral-950/50 backdrop-blur-2xl border border-white/5 hover:border-cyan-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group transition-colors duration-500 hover:shadow-[0_0_40px_rgba(34,211,238,0.1)]">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-cyan-400/80 font-display font-semibold tracking-widest text-sm flex items-center gap-2 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)] uppercase">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  Enter Your Passcode
                </label>
                <div className="relative group/input">
                {/* Subtle pulsating red glow background */}
                <AnimatePresence>
                  {analysis.vulnerabilities.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute -inset-0.5 bg-red-500/20 blur-md rounded-2xl animate-pulse pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                <input
                  type={showPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter Passcode..."
                  className={`w-full bg-[#050505]/80 backdrop-blur-md relative z-10 border ${analysis.vulnerabilities.length > 0 ? 'border-red-500/70 shadow-[inset_0_0_20px_rgba(239,68,68,0.1),0_0_20px_rgba(239,68,68,0.3)]' : 'border-white/10 group-hover/input:border-cyan-500/40'} rounded-2xl px-6 py-6 text-4xl font-mono tracking-[0.25em] text-white placeholder-neutral-800 focus:outline-none ${analysis.vulnerabilities.length > 0 ? 'focus:border-red-500 focus:ring-red-500/50' : 'focus:border-cyan-500 focus:ring-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]'} focus:ring-2 transition-all duration-300`}
                />
                
                <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-4 z-20">
                  <AnimatePresence>
                    {analysis.vulnerabilities.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="text-red-500 relative flex items-center justify-center"
                      >
                         <AlertTriangle className="w-6 h-6 relative z-10" />
                         <div className="absolute inset-0 bg-red-500/80 rounded-full animate-ping" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="text-neutral-600 hover:text-cyan-400 transition-colors"
                  >
                    {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              </div>

              {/* Strength Meter */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs uppercase tracking-widest text-neutral-500 font-medium">Security Level</span>
                  <span className={`text-[12px] font-display font-bold uppercase tracking-widest ${strengthTextColor}`}>
                    {strengthText}
                  </span>
                </div>
                
                <div className="h-2 w-full bg-neutral-900/80 rounded-full overflow-hidden shadow-inner ring-1 ring-white/5">
                  <motion.div
                    className={`h-full rounded-full ${strengthColor} relative`}
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.max(2, analysis.score)}%` }}
                    transition={{ type: 'spring', bounce: 0, duration: 0.8 }}
                  >
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-shimmer -translate-x-full" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

        {/* Vulnerability Warnings */}
          <AnimatePresence mode="popLayout">
            {analysis.vulnerabilities.length > 0 && (
              <motion.div
                key="vulnerabilities-panel"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-[#1a0505]/60 backdrop-blur-md border border-red-500/20 rounded-2xl p-6 flex flex-col gap-3 relative shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full" />
                  <div className="flex items-center gap-2 text-red-500">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                    <span className="font-display font-medium text-xs uppercase tracking-widest drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]">Vulnerabilities Detected</span>
                  </div>
                  <ul className="space-y-3 relative z-10 mt-2">
                    {analysis.vulnerabilities.map((vuln, index) => (
                      <li key={`${vuln}-${index}`} className="text-[13px] text-red-200/80 flex items-start gap-3">
                        <span className="text-red-500/80 mt-0.5 mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                        {getVulnerabilityMessage(vuln)}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Column: Telemetry and Recommendations */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-950/40 backdrop-blur-md border border-white/5 rounded-2xl p-5 flex flex-col justify-between group hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-display uppercase tracking-widest mb-6 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)] relative z-10">
                <Lock className="w-4 h-4" />
                <span>Possible Passcodes</span>
              </div>
              <div className="relative z-10">
                <div className="text-2xl font-mono text-neutral-100 truncate flex items-baseline gap-1 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]" title={analysis.combinations.toLocaleString()}>
                  {analysis.combinations === 0 ? "0" : 
                  analysis.combinations >= 1e12 ? `${(analysis.combinations / 1e12).toFixed(1)}T` :
                  analysis.combinations >= 1e9 ? `${(analysis.combinations / 1e9).toFixed(1)}B` :
                  analysis.combinations >= 1e6 ? `${(analysis.combinations / 1e6).toFixed(1)}M` :
                  analysis.combinations >= 1e3 ? `${(analysis.combinations / 1e3).toFixed(1)}k` :
                  analysis.combinations.toString()}
                </div>
                <div className="text-[10px] text-cyan-500/70 mt-1 font-mono uppercase tracking-wider group-hover:text-cyan-400 transition-colors drop-shadow-[0_0_3px_rgba(34,211,238,0.4)]">
                  {analysis.length} chars • {analysis.charsetSize} char types
                </div>
              </div>
            </div>

            <div className="bg-neutral-950/40 backdrop-blur-md border border-white/5 rounded-2xl p-5 flex flex-col justify-between group hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(248,113,113,0.15)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-2 text-red-400 text-xs font-display uppercase tracking-widest mb-6 drop-shadow-[0_0_5px_rgba(248,113,113,0.5)] relative z-10">
                <Terminal className="w-4 h-4" />
                <span>Fastest Crack Time</span>
              </div>
              <div className="relative z-10">
                <div className="text-xl font-mono text-neutral-100 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">
                  {analysis.length === 0 ? "--:--:--" : formatTime(analysis.unrestrictedTimeSec)}
                </div>
                <div className="text-[10px] text-red-500/70 mt-1 font-mono uppercase tracking-wider group-hover:text-red-400 transition-colors drop-shadow-[0_0_3px_rgba(248,113,113,0.4)]">
                  @ {triesPerSecond >= 1000000000 ? `${triesPerSecond / 1000000000}B` : triesPerSecond >= 1000000 ? `${triesPerSecond / 1000000}M` : triesPerSecond >= 1000 ? `${triesPerSecond / 1000}k` : triesPerSecond} tries / sec
                </div>
              </div>
            </div>
          </div>

          {/* Brute Force Restriction Explanation */}
          <div className="bg-neutral-950/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[140px] hover:border-emerald-500/40 hover:shadow-[0_0_30px_rgba(52,211,153,0.1)] transition-all duration-300 group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex justify-between items-start mb-2 relative z-10">
              <h3 className="text-xs font-display font-medium text-emerald-400 uppercase tracking-widest flex items-center gap-2 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]">
                <Shield className="w-4 h-4" /> With Phone Lockout
              </h3>
            </div>
            <p className="text-neutral-400 text-[13px] leading-relaxed relative z-10">
              Most phones lock the screen after {lockoutTries} wrong guesses for {lockoutDurationSec} seconds, slowing down hackers drastically.
            </p>
            <div className="bg-[#050505]/60 rounded-xl border border-white/5 p-4 mt-4 flex justify-between items-center relative z-10">
              <span className="text-[11px] text-emerald-500/80 font-display uppercase tracking-widest">Crack Time On Phone</span>
              <span className="text-emerald-400 font-mono text-base font-bold tracking-wide shadow-emerald-500/20 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]">
                {analysis.length === 0 ? "..." : formatTime(analysis.restrictedTimeSec)}
              </span>
            </div>
          </div>

          {/* Recommendations Engine */}
          <div className="flex-1 bg-neutral-950/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex flex-col relative overflow-hidden hover:border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] transition-all duration-300 group">
             {/* Cyber accent line */}
             <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-purple-500/50 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
             <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
             
             <h3 className="text-xs font-display font-medium text-purple-400 uppercase tracking-widest mb-5 ml-2 drop-shadow-[0_0_5px_rgba(168,85,247,0.5)] flex items-center gap-2 relative z-10">
			  <Zap className="w-4 h-4" /> Ways to Improve
            </h3>
            
            <div className="flex-1 space-y-3 ml-2 relative z-10">
              <AnimatePresence mode="popLayout">
                {analysis.length > 0 && analysis.length < 6 && (
                  <motion.div
                    key="rec-length"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="p-3.5 rounded-lg bg-blue-950/30 text-blue-300/80 text-[13px] border border-blue-900/40 hover:bg-blue-900/30 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                      <div>
                        <strong className="text-blue-400 tracking-wide block mb-0.5 uppercase">Make It Longer</strong> 
                        Changing a 4-digit PIN into a 6-digit PIN makes it 100 times harder for a computer to guess.
                      </div>
                    </div>
                  </motion.div>
                )}

                {analysis.length > 0 && analysis.charsetSize === 10 && (
                  <motion.div
                    key="rec-charset"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="p-3.5 rounded-lg bg-purple-950/30 text-purple-300/80 text-[13px] border border-purple-900/40 hover:bg-purple-900/30 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                      <div>
                        <strong className="text-purple-400 tracking-wide block mb-0.5 uppercase">Mix Numbers &amp; Letters</strong> 
                        If the app allows it, add just one letter or symbol into your passcode. This completely stops standard number-guessing attacks.
                      </div>
                    </div>
                  </motion.div>
                )}

                {analysis.vulnerabilities.length > 0 && (
                  <motion.div
                    key="rec-vuln"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="p-3.5 rounded-lg bg-amber-950/30 text-amber-300/80 text-[13px] border border-amber-900/40 hover:bg-amber-900/30 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse" />
                      <div>
                        <strong className="text-amber-400 tracking-wide block mb-0.5 uppercase">Avoid Obvious Patterns</strong> 
                        Hackers instantly try sequences (like 1234), repeated numbers (like 0000), and birth dates. Try mixing the numbers up randomly.
                      </div>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  key="rec-universal"
                  layout
                  className="p-4 rounded-lg bg-neutral-900/50 text-neutral-400 text-[13px] flex gap-3 items-start border border-neutral-800 mt-auto hover:bg-neutral-800/60 transition-colors"
                >
                  <Fingerprint className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]" />
                  <div className="leading-relaxed">
                    <strong className="text-emerald-400 block mb-1 uppercase">Turn on extra protection</strong>
                    The best way to protect your account is to turn on Face ID, Fingerprint login, or Two-Factor Authentication if the app offers it.
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Modal Component */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-5 border-b border-neutral-800 bg-neutral-950/50">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-cyan-500" />
                  <h2 className="text-lg font-display font-bold text-neutral-200 uppercase tracking-wide">How It Works</h2>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-md text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm text-neutral-400">
                <p className="text-neutral-300 leading-relaxed text-base border-b border-neutral-800/50 pb-4">
                  Welcome to the PIN Vulnerability Analyzer. This dashboard provides real-time feedback on your passcode's strength, giving you the insights needed to protect your data effectively.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4 p-3 bg-black/50 rounded-lg border border-neutral-800/50">
                    <div className="shrink-0 pt-0.5">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-xs ring-1 ring-cyan-500/30">1</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-200 mb-1">Enter your passcode</h4>
                      <p className="text-neutral-400 text-[13px] leading-relaxed">Type numbers, letters, or symbols into the main Security Vault input field. Everything happens locally right in your browser—no data is sent to over the internet.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-3 bg-black/50 rounded-lg border border-neutral-800/50">
                    <div className="shrink-0 pt-0.5">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-xs ring-1 ring-cyan-500/30">2</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-200 mb-1">Review Vulnerabilities</h4>
                      <p className="text-neutral-400 text-[13px] leading-relaxed">If there's an obvious weak spot, like a repeated number or common pattern (e.g. 1234), a pulsing red alert will appear with explanations of what attackers look for.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-3 bg-black/50 rounded-lg border border-neutral-800/50">
                    <div className="shrink-0 pt-0.5">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-xs ring-1 ring-cyan-500/30">3</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-200 mb-1">Follow Recommendations</h4>
                      <p className="text-neutral-400 text-[13px] leading-relaxed">The "Ways to Improve" section updates dynamically with tailored advice on how to harden your passcode against brute-force attacks.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-950/20 border border-cyan-900/30 rounded-lg p-4 mt-6">
                  <p className="text-[13px] text-cyan-400/80 leading-relaxed italic">
                    Interested in the underlying math? Click on the "Calculations" button next to this one to dive into the technical details and formulas powering the tool.
                  </p>
                </div>
              </div>
              
              {/* Modal Footer */}
              <div className="p-4 border-t border-neutral-800 bg-neutral-900/30 flex justify-end">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg text-sm transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Math Modal Component */}
      <AnimatePresence>
        {isMathModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMathModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-5 border-b border-neutral-800 bg-neutral-950/50">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-purple-500" />
                  <h2 className="text-lg font-display font-bold text-neutral-200 uppercase tracking-wide">Security Calculations</h2>
                </div>
                <button 
                  onClick={() => setIsMathModalOpen(false)}
                  className="p-1.5 rounded-md text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm text-neutral-400">
                
                {/* Section 1 */}
                <div className="space-y-2 border-b border-neutral-800/50 pb-5">
                  <h3 className="text-cyan-400 font-semibold text-base flex items-center gap-2">
                    <Lock className="w-4 h-4" /> Possible Passcodes (Entropy)
                  </h3>
                  <p className="leading-relaxed">
                    <strong>"Possible Passcodes"</strong> refers to the total number of unique combinations that can be created with your chosen length and character types. It represents the entire "search space" an attacker has to guess through. Mathematically, it is derived using the formula <code className="text-cyan-300 bg-cyan-950/50 px-1 py-0.5 rounded border border-cyan-900/50">C = S <sup className="text-[10px]">L</sup></code>, where <strong>S</strong> is the Charset Size (10 for numeric only, up to 62 for alphanumeric) and <strong>L</strong> is the Length of the PIN.
                  </p>
                </div>

                {/* Section 2 */}
                <div className="space-y-3 border-b border-neutral-800/50 pb-5">
                  <h3 className="text-red-400 font-semibold text-base flex items-center gap-2">
                    <Terminal className="w-4 h-4" /> Fastest Crack Time (Unrestricted)
                  </h3>
                  <p className="leading-relaxed">
                    The <strong>"Fastest Crack Time"</strong> metric shows how long it would take an attacker to guess your passcode if they completely bypassed your device's security locks (like offline cracking).
                  </p>
                  
                  <div className="p-4 bg-[#0a0a0a] border border-neutral-800/80 rounded-lg mt-3">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Adjust Attacker Speed</span>
                      <span className="text-xs font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                        {triesPerSecond.toLocaleString()} tries/sec
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                      {[
                        { val: 10000, label: '10k', desc: 'Basic CPU' },
                        { val: 100000, label: '100k', desc: 'Fast CPU' },
                        { val: 1000000, label: '1M', desc: 'Basic GPU' },
                        { val: 1000000000, label: '1B', desc: 'Botnet/ASIC' }
                      ].map(speed => (
                        <button
                          key={speed.val}
                          onClick={() => setTriesPerSecond(speed.val)}
                          className={`flex flex-col items-center justify-center py-2 px-1 rounded border transition-all ${
                            triesPerSecond === speed.val 
                              ? 'bg-red-500/10 border-red-500/40 shadow-[inset_0_0_10px_rgba(239,68,68,0.1)]' 
                              : 'bg-black border-neutral-800 hover:border-neutral-600'
                          }`}
                        >
                          <span className={`font-mono text-xs ${triesPerSecond === speed.val ? 'text-red-400' : 'text-neutral-300'}`}>{speed.label}</span>
                          <span className={`text-[9px] mt-0.5 ${triesPerSecond === speed.val ? 'text-red-500/70' : 'text-neutral-600'}`}>{speed.desc}</span>
                        </button>
                      ))}
                    </div>
                    
                    <p className="text-[12px] text-neutral-500 italic leading-relaxed border-t border-neutral-800/50 pt-3">
                      * Most basic computations start at 10,000 tries per second. Keep in mind these are estimates; modern specialized hardware can break billions of hashes per second.
                    </p>
                  </div>
                </div>

                {/* Section 3 */}
                <div className="space-y-3 border-b border-neutral-800/50 pb-5">
                  <h3 className="text-emerald-400 font-semibold text-base flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Smart Device Lockout (Restricted)
                  </h3>
                  <p className="leading-relaxed">
                    Standard endpoints like phones artificially bottleneck attacks. We estimate crack time assuming a penalty of a <strong className="text-neutral-300">{lockoutDurationSec >= 60 ? `${lockoutDurationSec / 60}-minute` : `${lockoutDurationSec}-second`} lockout per {lockoutTries} incorrect validations</strong>. This makes short numeric pins practically secure against remote brute-force, provided physical device security remains intact and there are no operating system exploits.
                  </p>

                  <div className="p-4 bg-[#0a0a0a] border border-neutral-800/80 rounded-lg mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label htmlFor="lockoutTries" className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Tries Before Lockout</label>
                        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{lockoutTries}</span>
                      </div>
                      <input 
                        id="lockoutTries"
                        type="range" 
                        min="1" 
                        max="20" 
                        value={lockoutTries} 
                        onChange={(e) => setLockoutTries(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label htmlFor="lockoutDuration" className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Lockout Duration</label>
                        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{lockoutDurationSec}s</span>
                      </div>
                      <input 
                        id="lockoutDuration"
                        type="range" 
                        min="1" 
                        max="300" 
                        step="1"
                        value={lockoutDurationSec} 
                        onChange={(e) => setLockoutDurationSec(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 4 */}
                <div className="space-y-2">
                  <h3 className="text-amber-400 font-semibold text-base flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Detecting Common Patterns (Heuristics)
                  </h3>
                  <div className="bg-black border border-neutral-800 rounded p-4 mt-2">
                    <ul className="space-y-3">
                      <li><strong className="text-neutral-300 block mb-0.5">Sequential:</strong> Flags numbers in order like 1234 or 8765 because human brains prefer sequential simplicity.</li>
                      <li><strong className="text-neutral-300 block mb-0.5">Keypad Shapes:</strong> Looks for simple swipes on the screen, like 2580 (a straight line down the middle of a phone keypad).</li>
                      <li><strong className="text-neutral-300 block mb-0.5">Important Dates:</strong> Detects common societal birth years (1900-2025) because dates of birth are heavily used.</li>
                    </ul>
                  </div>
                </div>

              </div>
              
              {/* Modal Footer */}
              <div className="p-4 border-t border-neutral-800 bg-neutral-900/30 flex justify-end">
                <button 
                  onClick={() => setIsMathModalOpen(false)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg text-sm transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

