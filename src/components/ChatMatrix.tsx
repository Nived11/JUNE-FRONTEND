import { MicOff } from "lucide-react";

interface ChatMatrixProps {
  theme: any;
  transcript: string;
  juneReply: string;
  isSystemActive: boolean;
  isJuneSpeaking: boolean;
  stopSpeaking: () => void;
}

export function ChatMatrix({ theme, transcript, juneReply, isSystemActive, isJuneSpeaking, stopSpeaking }: ChatMatrixProps) {
  return (
    <div className={`w-full h-58 border rounded-xl backdrop-blur-xl flex flex-col justify-between overflow-hidden relative transition-all duration-500 ${theme.logBox} mt-6`}>
      <div className={`px-4 py-1.5 border-b flex items-center justify-between text-[8px] tracking-wider ${theme.logHeader} select-none`}>
        <span>Live Chat</span>
        <span>v3.8_PRO</span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
        {(!transcript && !juneReply) && (
          <div className="h-full flex items-center justify-center text-center text-slate-700/20 text-[8px] uppercase tracking-[0.2em] py-14">
            {isSystemActive ? "Awaiting Audio Stream Payload..." : "Neural Interconnect Dark"}
          </div>
        )}
        {transcript && isSystemActive && (
          <div className="text-right max-w-[85%] ml-auto animate-fade-in">
            <span className="text-[8px] uppercase tracking-widest text-blue-500/80 block font-bold mb-0.5">Human Link</span>
            <div className={`border px-3 py-1.5 rounded-xl rounded-tr-none text-left inline-block bg-slate-900/40 text-blue-200 text-[11px] leading-relaxed ${theme.border}`}>{transcript}</div>
          </div>
        )}
        {juneReply && isSystemActive && (
          <div className="text-left max-w-[95%] mr-auto animate-fade-in">
            <span className="text-[8px] uppercase tracking-widest text-blue-400 block font-bold mb-0.5">J.U.N.E Core</span>
            <div id="june-speech-payload" className="bg-blue-900/10 border border-blue-500/20 p-3 rounded-xl rounded-tl-none shadow-[0_0_15px_rgba(59,130,246,0.05)] text-blue-100 text-[11px] leading-relaxed w-full text-left">
              {juneReply}
            </div>
          </div>
        )}
      </div>

      {isJuneSpeaking && (
        <div className="w-full flex justify-center pb-3 pt-1 bg-transparent z-10">
          <button 
            onClick={stopSpeaking}
            className="flex items-center gap-1.5 px-3 py-1 rounded border border-red-500/30 bg-red-950/20 text-red-400 text-[8px] font-bold tracking-wider uppercase hover:bg-red-900/30 hover:border-red-500/50 transition-all duration-300 cursor-pointer shadow-[0_0_10px_rgba(239,68,68,0.15)] animate-fade-in"
          >
            <MicOff className="w-2.5 h-2.5 text-red-400" />
            <span>Stop Stream</span>
          </button>
        </div>
      )}
    </div>
  );
}