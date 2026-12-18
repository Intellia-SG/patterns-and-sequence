// src/components/IntroScreen.jsx
import story1 from '../assets/story/1.png';

const JOURNEY_STEPS = [
  { icon: '🔍', label: 'Wonder',   desc: 'Spark Mystery',   color: 'purple' },
  { icon: '📖', label: 'Story',    desc: '3 Parts (A,B,C)', color: 'amber' },
  { icon: '🧪', label: 'Simulate', desc: '3 Labs (A,B,C)',  color: 'teal' },
  { icon: '🎮', label: 'Play',     desc: '10 Worlds',       color: 'emerald' },
  { icon: '📝', label: 'Reflect',  desc: 'Recap & Badges',  color: 'indigo' },
];

export default function IntroScreen({ onBegin }) {
  return (
    <div className="w-full h-full flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto select-none z-10">
      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between py-2">
        {/* Curriculum Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-extrabold px-5 py-1 rounded-full shadow-lg mb-2 tracking-wide shrink-0">
          ✨ Intellia Global · Grade 4 Mathematics
        </div>

        {/* Title */}
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white text-center leading-tight tracking-tight mb-2 shrink-0">
          NumberQuest
          <span className="text-amber-300 font-black block text-2xl sm:text-4xl drop-shadow-[0_4px_16px_rgba(250,204,21,0.45)] mt-0.5">
            Whole Numbers, Patterns &amp; Sequences up to 1,00,000
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center gap-2.5 mb-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border-2 border-amber-400 text-amber-300 flex items-center justify-center text-xl shadow-[0_0_16px_rgba(250,204,21,0.4)] shrink-0">
            🐣
          </div>
          <div className="bg-white rounded-full px-4 sm:px-5 py-1.5 text-[#0c031d] font-display font-extrabold text-xs sm:text-sm md:text-base shadow-xl flex items-center gap-1.5">
            <span>Let&apos;s explore whole numbers, place value &amp; patterns!</span>
            <span>🔢</span>
          </div>
        </div>

        {/* Teaser card with story preview */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center mb-3.5 shrink-0">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full mb-3 text-left">
            <img
              src={story1}
              alt="Maya and Chirpy discovering 45,236 coins"
              className="w-full sm:w-44 h-24 object-cover rounded-2xl border border-white/20 shadow-md shrink-0"
            />
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-semibold">
              Join <strong className="text-amber-300">Maya</strong>, <strong className="text-purple-300">Zara</strong>, and <strong className="text-yellow-200">Chirpy</strong> to crack big 5-digit numbers, discover real-world pattern rules, and climb all the way to <strong className="text-cyan-300">1,00,000</strong>!
            </p>
          </div>

          <p className="text-amber-400 text-xs font-display font-extrabold tracking-wider text-center mb-2 uppercase">
            YOUR 5-PHASE MATH QUEST
          </p>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 w-full text-center">
            {JOURNEY_STEPS.map((st) => (
              <div key={st.label} className="flex flex-col items-center p-1.5 rounded-2xl bg-white/5 border border-purple-400/20">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-amber-400/50 bg-[#23104c] flex items-center justify-center text-base shadow-sm mb-1">
                  {st.icon}
                </div>
                <p className="font-display font-extrabold text-white text-[11px] sm:text-xs">{st.label}</p>
                <p className="text-slate-300 text-[9px] sm:text-[11px] font-bold leading-tight mt-0.5 hidden sm:block">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Begin Button */}
        <button
          onClick={onBegin}
          className="btn-gold font-display font-black text-base sm:text-lg px-10 py-3 rounded-full shadow-[0_0_24px_rgba(250,204,21,0.5)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          Begin Quest 🚀
        </button>
      </div>
    </div>
  );
}
