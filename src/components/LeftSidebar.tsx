import { TacticalClock } from "./TacticalClock";
import { CloudSun, ShieldCheck, Terminal as TermIcon } from "lucide-react";

interface LeftSidebarProps {
  theme: any;
  weather: any;
  systemState: string;
  isSystemActive: boolean;
  sysSpecs: { os: string; browser: string };
  logs: any[];
}

export function LeftSidebar({ theme, weather, systemState, isSystemActive, sysSpecs, logs }: LeftSidebarProps) {
  return (
    <section className="lg:col-span-4 flex flex-col justify-between h-full space-y-4">
      <TacticalClock theme={theme} />

      {/* Atmospheric Frame */}
      <div className={`border rounded-xl p-4 max-w-72.5 w-full ml-4 relative overflow-hidden transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
        <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${theme.cornerBorder}`} />
        <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${theme.cornerBorder}`} />
        
        <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.2em] mb-1">
          <CloudSun className={`w-3.5 h-3.5 ${theme.iconColor}`} />
          <span className={theme.textMuted}>ATMOSPHERIC METRIC</span>
        </div>
        <div className={`text-2xl font-light tracking-wide ${theme.cyanText}`}>{weather.temp}</div>
        <div className={`text-[8px] uppercase tracking-[0.15em] mt-0.5 ${theme.subText}`}>
          {systemState !== "OFFLINE" ? weather.desc : "ENVIRONMENT STREAMS DISCONNECTED"}
        </div>
      </div>

      {/* Telemetry Array */}
      <div className={`border rounded-xl p-4 max-w-75 w-full mr-auto relative overflow-hidden text-[9px] space-y-1.5 transition-all duration-500 ${theme.cardBg} ${theme.border} ${theme.telemetryText}`}>
        <div className={`flex items-center gap-2 font-bold uppercase tracking-[0.15em] mb-1 ${theme.boldText}`}>
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>SECURE TELEMETRY</span>
        </div>
        <div className="flex justify-between border-b border-slate-900/30 pb-0.5">
          <span>HOST:</span> 
          <span className={isSystemActive ? 'text-blue-400' : systemState === "STANDBY" ? 'text-amber-500' : 'text-red-900/60'}>{sysSpecs.os}</span>
        </div>
        <div className="flex justify-between"><span>MATRIX:</span> <span className={theme.onlineText}>{navigator.onLine ? "ONLINE" : "OFFLINE"}</span></div>
      </div>

      {/* Core Log Terminal */}
      <div className={`flex-1 min-h-47.5 border rounded-xl backdrop-blur-xl flex flex-col overflow-hidden relative transition-all duration-500 ${theme.logBox}`}>
        <div className={`px-3 py-1.5 border-b flex items-center gap-2 text-[8px] tracking-wider ${theme.logHeader} select-none`}>
          <TermIcon className="w-3 h-3" />
          <span>CORE_DIAGNOSTIC_KERNEL.LOG</span>
        </div>

        <div className="flex-1 p-3 overflow-y-auto space-y-1 text-[9px] font-mono leading-relaxed max-h-[calc(100vh-510px)]">
          {logs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-center text-slate-700/20 text-[8px] uppercase tracking-[0.25em] py-12">
              Awaiting Core Stream Load...
            </div>
          ) : (
            logs.map((log, idx) => (
              <div key={idx} className="flex gap-2 items-start break-all whitespace-pre-wrap">
                <span className="text-slate-600/40 font-sans select-none shrink-0">[{log.timestamp}]</span>
                <span className={log.type === 'error' ? theme.logTextError : log.type === 'warn' ? theme.logTextWarn : log.type === 'success' ? theme.logTextSuccess : theme.logTextNormal}>
                  {log.message}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}