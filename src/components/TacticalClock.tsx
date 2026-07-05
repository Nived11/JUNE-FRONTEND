import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface ClockProps {
  theme: any;
}

// 7 Segments Mapping (A, B, C, D, E, F, G)
const segmentMap: Record<string, boolean[]> = {
  "0": [true, true, true, true, true, true, false],
  "1": [false, true, true, false, false, false, false],
  "2": [true, true, false, true, true, false, true],
  "3": [true, true, true, true, false, false, true],
  "4": [false, true, true, false, false, true, true],
  "5": [true, false, true, true, false, true, true],
  "6": [true, false, true, true, true, true, true],
  "7": [true, true, true, false, false, false, false],
  "8": [true, true, true, true, true, true, true],
  "9": [true, true, true, true, false, true, true],
  " ": [false, false, false, false, false, false, false],
};

function SegmentDigit({ digit, activeClass }: { digit: string; activeClass: string }) {
  const activeSegments = segmentMap[digit] || segmentMap[" "];

  return (
    <div className="relative w-7 h-12 mx-0.5 select-none shrink-0 scale-95">
      {/* BACKGROUND GHOST SKELETON */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-1 right-1 h-1 bg-white rounded-full" />
        <div className="absolute top-1 bottom-6 right-0 w-1 bg-white rounded-full" />
        <div className="absolute top-6 bottom-1 right-0 w-1 bg-white rounded-full" />
        <div className="absolute bottom-0 left-1 right-1 h-1 bg-white rounded-full" />
        <div className="absolute top-6 bottom-1 left-0 w-1 bg-white rounded-full" />
        <div className="absolute top-1 bottom-6 left-0 w-1 bg-white rounded-full" />
        <div className="absolute top-5.5 left-1 right-1 h-1 bg-white rounded-full" />
      </div>

      {/* ACTIVE SEGMENTS */}
      {activeSegments[0] && <div className={`absolute top-0 left-1 right-1 h-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[1] && <div className={`absolute top-1 bottom-6 right-0 w-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[2] && <div className={`absolute top-6 bottom-1 right-0 w-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[3] && <div className={`absolute bottom-0 left-1 right-1 h-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[4] && <div className={`absolute top-6 bottom-1 left-0 w-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[5] && <div className={`absolute top-1 bottom-6 left-0 w-1 rounded-full transition-all duration-300 ${activeClass}`} />}
      {activeSegments[6] && <div className={`absolute top-5.5 left-1 right-1 h-1 rounded-full transition-all duration-300 ${activeClass}`} />}
    </div>
  );
}

export function TacticalClock({ theme }: ClockProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  let hours = time.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const hrsStr = String(hours).padStart(2, "0");
  const minsStr = String(time.getMinutes()).padStart(2, "0");
  const secsStr = String(time.getSeconds()).padStart(2, "0");

  const mainDigitClass = `${theme.clockText} ${
    theme.clockText.includes('text-blue-100') 
      ? 'bg-blue-400' 
      : theme.clockText.includes('text-red-900') 
      ? 'bg-red-600/70' 
      : 'bg-amber-400'
  }`;

  return (
    <div className={`border rounded-xl p-4 max-w-77.5 w-full mr-auto relative overflow-hidden transition-all duration-500 ${theme.cardBg} ${theme.border} mt-2`}>
      <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${theme.cornerBorder} transition-all duration-500`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${theme.cornerBorder} transition-all duration-500`} />
      
      <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] mb-2.5">
        <Clock className={`w-3.5 h-3.5 ${theme.iconColor} transition-all duration-500`} />
        <span className={`${theme.textMuted} transition-all duration-500`}>SYSTEM CHRONO // IST_NODE</span>
      </div>

      {/* 📟 UNIFIED THEME 7-SEGMENT DISPLAY */}
      <div className={`relative flex items-center justify-between border rounded-lg p-3.5 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500 ${theme.logBox} bg-black/60`}>
        
        <div className="flex items-center">
          {/* HOURS */}
          <SegmentDigit digit={hrsStr[0]} activeClass={mainDigitClass} />
          <SegmentDigit digit={hrsStr[1]} activeClass={mainDigitClass} />

          {/* COLON (BLINKING) */}
          <div className="flex flex-col justify-center gap-2.5 mx-1.5 h-12 animate-pulse">
            <div className={`w-1 h-1 rounded-full ${mainDigitClass}`} />
            <div className={`w-1 h-1 rounded-full ${mainDigitClass}`} />
          </div>

          {/* MINUTES */}
          <SegmentDigit digit={minsStr[0]} activeClass={mainDigitClass} />
          <SegmentDigit digit={minsStr[1]} activeClass={mainDigitClass} />

          {/* COLON (BLINKING) */}
          <div className="flex flex-col justify-center gap-2.5 mx-1.5 h-12 animate-pulse [animation-delay:0.2s]">
            <div className={`w-1 h-1 rounded-full ${mainDigitClass}`} />
            <div className={`w-1 h-1 rounded-full ${mainDigitClass}`} />
          </div>

          {/* SECONDS (SAME COLOR AS SYSTEM THEME) */}
          <SegmentDigit digit={secsStr[0]} activeClass={mainDigitClass} />
          <SegmentDigit digit={secsStr[1]} activeClass={mainDigitClass} />
        </div>

        {/* RIGHT SIDE DATA METRIC */}
        <div className="flex flex-col items-end justify-center h-12 font-mono space-y-1 pl-2 select-none">
          <span className={`text-[7px] font-bold tracking-widest px-1 py-0.5 rounded border transition-all duration-500 uppercase ${
            theme.clockText.includes('text-blue-100')
              ? "text-cyan-400 bg-cyan-950/20 border-cyan-500/30 shadow-[0_0_8px_rgba(34,211,238,0.2)]" 
              : theme.clockText.includes('text-red-900')
              ? "text-red-800/60 bg-red-950/5 border-red-950/20"
              : "text-amber-500 bg-amber-950/20 border-amber-500/20"
          }`}>
            {ampm}
          </span>
          
          <div className="flex items-center gap-1 text-[6px] tracking-tighter text-slate-500">
            {theme.clockText.includes('text-blue-100') && (
              <>
                <span className="h-1 w-1 rounded-full bg-emerald-500 animate-ping" />
                <span className={theme.onlineText}>SYNC</span>
              </>
            )}
            {theme.clockText.includes('text-amber-100') && (
              <>
                <span className="h-1 w-1 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-amber-600/60">STBY</span>
              </>
            )}
            {theme.clockText.includes('text-red-900') && (
              <>
                <span className="h-1 w-1 rounded-full bg-red-900/40" />
                <span className="text-red-950/40">LN_OFF</span>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}