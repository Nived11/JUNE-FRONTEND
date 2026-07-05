import { Activity, Cpu, Layers, Zap, Network, Radio } from "lucide-react";

interface QuantumMetricsProps {
  theme: any;
  isSystemActive: boolean;
  systemState: string;
  isSystemOffline: boolean;
  pulseWidth: string;
}

export function QuantumMetrics({ theme, isSystemActive, systemState, isSystemOffline, pulseWidth }: QuantumMetricsProps) {
  return (
    <div className={`border rounded-xl p-4 flex-1 w-full mr-auto backdrop-blur-xl text-[10.5px] space-y-4.5 transition-all duration-500 ${theme.cardBg} ${theme.border} ${theme.telemetryText} mb-2 overflow-hidden`}>
      <div className={`flex items-center gap-2 font-bold uppercase tracking-[0.15em] text-[11px] ${theme.boldText}`}>
        <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
        <span>QUANTUM THREAD METRICS</span>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-[8.5px] mb-1"><span>NEURAL PROCESSLOAD</span> <span className="font-bold">{isSystemActive ? "38%" : "0%"}</span></div>
          <div className="w-full bg-slate-950/40 h-1.5 rounded-full overflow-hidden border border-slate-900/60">
            <div className={`h-full transition-all duration-800 ${isSystemActive ? 'bg-linear-to-r from-blue-600 to-blue-400 w-[38%]' : systemState === "STANDBY" ? 'bg-amber-600/40 w-[5%]' : 'w-0'}`} />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-[8.5px] mb-1"><span>SYNAPSE LATENCY</span> <span className="font-bold">{isSystemActive ? "0.01ms" : "STABLE"}</span></div>
          <div className="w-full bg-slate-950/40 h-1.5 rounded-full overflow-hidden border border-slate-900/60">
            <div className={`h-full transition-all duration-800 ${isSystemActive ? 'bg-linear-to-r from-cyan-500 to-cyan-300 w-[92%]' : systemState === "STANDBY" ? 'bg-amber-500/30 w-[12%]' : 'w-0'}`} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-slate-900/40 pt-3.5 text-[10px]">
          <div className="flex items-center gap-2">
            <Cpu className={`w-4 h-4 ${isSystemActive ? 'text-emerald-400 ' : 'text-slate-500'}`} />
            <div>
              <span className="block text-slate-500 uppercase tracking-tight text-[7.5px]">CORE TEMP</span>
              <span className={`font-bold text-[10.5px] ${isSystemActive ? 'text-emerald-400' : 'text-slate-400'}`}>{isSystemActive ? "41.5 °C" : "32.0 °C"}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <div>
              <span className="block text-slate-500 uppercase tracking-tight text-[7.5px]">DATA PIPELINE</span>
              <span className="font-bold text-blue-400 text-[10.5px]">READY_NODE_A</span>
            </div>
          </div>
        </div>

        <div className="space-y-3.5 border-t border-slate-900/40 pt-3 text-[10px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Zap className={`w-3.5 h-3.5 ${isSystemActive ? 'text-amber-400 animate-bounce' : ''}`} />
              <span>THREAD BUFFER :</span>
            </div>
            <div className="w-28 bg-slate-950/50 h-1.5 rounded-xs border border-slate-900 overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-1000 ease-in-out" style={{ width: isSystemActive ? pulseWidth : "4%" }} />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Network className="w-3.5 h-3.5 text-slate-500" />
              <span>SOCKET PIPELINE :</span>
            </div>
            <span className={`font-bold tracking-wider text-[10.5px] ${isSystemActive ? 'text-cyan-400' : 'text-slate-600'}`}>
              {isSystemActive ? "FLOW_OPEN_RECV" : "STBY_IDLE"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Radio className={`w-3.5 h-3.5 ${isSystemActive ? 'text-purple-400 animate-pulse' : ''}`} />
              <span>RF RESPONSE STACK :</span>
            </div>
            <span className={`font-bold text-[10.5px] ${isSystemActive ? 'text-purple-400' : 'text-slate-600'}`}>
              {isSystemActive ? "2.404 GHz SYNC" : "DISCONNECTED"}
            </span>
          </div>

          <div className="flex justify-between text-slate-500 border-t border-slate-900/20 pt-2">
            <span>ENTROPY BUFFER:</span>
            <span className="text-cyan-600 font-bold text-[10.5px]">0x7FFF9A2C</span>
          </div>

          <div className="flex justify-between text-slate-500">
            <span>QUANTUM UPTIME:</span>
            <span className="text-slate-400 text-[10.5px]">{isSystemOffline ? "00:00:00" : "04:12:44 STAT"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}