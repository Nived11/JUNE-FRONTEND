import type{ SystemState } from "../types/june";

export const getSystemTheme = (systemState: SystemState, isJuneSpeaking: boolean) => {
  switch (systemState) {
    case "ACTIVE":
      return {
        bg: "bg-[#020512] bg-radial-at-b from-blue-950/40 via-[#02071a] to-[#01030a] text-blue-100",
        border: "border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.05)]",
        cornerBorder: "border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]",
        coreBorder: isJuneSpeaking ? "border-blue-400 shadow-[0_0_45px_rgba(59,130,246,0.75)] scale-105" : "border-blue-500/40 shadow-[0_0_25px_rgba(59,130,246,0.2)]",
        dashedBorder: "border-blue-400/40",
        waveBg: "bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)]",
        cardBg: "bg-blue-950/10 backdrop-blur-md",
        textMuted: "text-blue-500/60",
        iconColor: "text-blue-400 animate-pulse",
        cyanText: "text-cyan-400 tracking-widest font-bold drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]",
        subText: "text-blue-500/50",
        telemetryText: "text-blue-400/60",
        boldText: "text-blue-400 font-bold",
        onlineText: "text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.3)]",
        statusText: "text-blue-400/70 tracking-[0.25em]",
        titleText: "text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.65)]",
        btnClass: "bg-blue-950/30 border-blue-500/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:border-blue-400",
        logBox: "bg-blue-950/10 border-blue-500/20",
        logHeader: "bg-blue-950/30 border-blue-950/50 text-blue-400/60",
        logTextNormal: "text-blue-400/80 font-medium",
        logTextSuccess: "text-emerald-400/90 font-medium",
        logTextWarn: "text-amber-400/90 font-medium",
        logTextError: "text-red-400/90 font-semibold drop-shadow-[0_0_3px_rgba(248,113,113,0.2)]",
        clockText: "text-blue-100 drop-shadow-[0_0_12px_rgba(191,219,254,0.4)]",
        statusLabel: "AWAITING YOUR COMMAND"
      };
    case "OFFLINE":
      return {
        bg: "bg-[#0a0202] bg-radial-at-b from-red-950/30 via-[#0a0202] to-[#030000] text-red-100",
        border: "border-red-900/30 shadow-[0_0_15px_rgba(239,68,68,0.03)]",
        cornerBorder: "border-red-700/40 shadow-[0_0_8px_rgba(239,68,68,0.15)]",
        coreBorder: "border-red-950/40 shadow-[0_0_20px_rgba(239,68,68,0.05)]",
        dashedBorder: "border-red-950/20",
        waveBg: "bg-red-950/40",
        cardBg: "bg-red-950/5 backdrop-blur-sm",
        textMuted: "text-red-900/40",
        iconColor: "text-red-950/40",
        cyanText: "text-red-600/50 tracking-widest font-bold",
        subText: "text-red-950/30",
        telemetryText: "text-red-900/40",
        boldText: "text-red-900/50 font-bold",
        onlineText: "text-red-950/40",
        statusText: "text-red-600/50 tracking-[0.25em]",
        titleText: "text-red-700/60 drop-shadow-[0_0_5px_rgba(239,68,68,0.1)]",
        btnClass: "bg-red-950/40 border-red-500/60 text-red-400 shadow-[0_0_3px_rgba(239,68,68,0.1)] hover:border-red-400",
        logBox: "bg-red-950/5 border-red-950/20",
        logHeader: "bg-red-950/10 border-red-950/30 text-red-900/40",
        logTextNormal: "text-red-900/50 font-medium", 
        logTextSuccess: "text-red-950/40 font-medium",
        logTextWarn: "text-amber-950/40 font-medium",
        logTextError: "text-red-800/60 font-semibold",
        clockText: "text-red-900/60",
        statusLabel: "JUNE SYSTEM POWERED OFF"
      };
    case "STANDBY":
    default:
      return {
        bg: "bg-[#060301] bg-radial-at-b from-amber-950/20 via-[#060301] to-[#020100] text-amber-100/90",
        border: "border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.02)]",
        cornerBorder: "border-amber-600/40 shadow-[0_0_8px_rgba(245,158,11,0.2)]",
        coreBorder: "border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.15)]",
        dashedBorder: "border-amber-500/20",
        waveBg: "bg-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.4)]",
        cardBg: "bg-amber-950/5 backdrop-blur-md",
        textMuted: "text-amber-600/50",
        iconColor: "text-amber-500/70 animate-pulse",
        cyanText: "text-amber-400 tracking-widest font-bold",
        subText: "text-amber-700/40",
        telemetryText: "text-amber-600/50",
        boldText: "text-amber-500 font-bold",
        onlineText: "text-amber-500/60",
        statusText: "text-amber-600/60 tracking-[0.25em]",
        titleText: "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]",
        btnClass: "bg-amber-950/20 border-amber-500/20 text-amber-500 hover:border-amber-400",
        logBox: "bg-amber-950/5 border-amber-500/10",
        logHeader: "bg-amber-950/20 text-amber-500/50 border-amber-950/40",
        logTextNormal: "text-amber-600/70 font-medium",
        logTextSuccess: "text-emerald-600/70 font-medium",
        logTextWarn: "text-amber-500 font-medium",
        logTextError: "text-red-500/70 font-semibold",
        clockText: "text-amber-100 drop-shadow-[0_0_10px_rgba(245,158,11,0.2)]",
        statusLabel: "LISTENING FOR WAKEUP..."
      };
  }
};