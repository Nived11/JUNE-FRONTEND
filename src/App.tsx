import { useState, useEffect } from "react";
import { useJuneVoice } from "./hooks/useJuneVoice";
import { useWeather } from "./hooks/useWeather";
import { getSystemTheme } from "./utils/themeUtils";
import { Power } from "lucide-react";
import { LeftSidebar } from "./components/LeftSidebar";
import { ChatMatrix } from "./components/ChatMatrix";
import { QuantumMetrics } from "./components/QuantumMetrics";

function App() {
  const { systemState: rawSystemState, transcript, juneReply, isJuneSpeaking, togglePower, stopSpeaking, logs = [] } = useJuneVoice();
  const weather = useWeather();
  
  const [initialLoad, setInitialLoad] = useState(true);
  useEffect(() => { setInitialLoad(false); }, []);

  const systemState = initialLoad ? "STANDBY" : (rawSystemState || "STANDBY");
  const theme = getSystemTheme(systemState, isJuneSpeaking);
  
  const isSystemActive = systemState === "ACTIVE";
  const isSystemOffline = systemState === "OFFLINE";

  const [sysSpecs, setSysSpecs] = useState({ os: "WINDOWS_X64", browser: "CHROME_ENGINE" });
  useEffect(() => {
    const userAgent = navigator.userAgent;
    let os = "WINDOWS_X64";
    if (userAgent.indexOf("Mac") !== -1) os = "MACOS_DARWIN";
    if (userAgent.indexOf("Linux") !== -1) os = "LINUX_CORE";
    setSysSpecs({ os, browser: "CHROME_ENGINE" });
  }, []);

  const [pulseWidth, setPulseWidth] = useState("45%");
  useEffect(() => {
    if (!isSystemActive) return;
    const interval = setInterval(() => {
      setPulseWidth(`${Math.floor(Math.random() * 40) + 40}%`);
    }, 1200);
    return () => clearInterval(interval);
  }, [isSystemActive]);

  return (
    <div className={`h-screen w-screen flex flex-col justify-between p-6 font-mono overflow-hidden select-none transition-colors duration-1000 ${theme.bg}`}>
      
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar { display: none !important; width: 0px !important; }
        * { -ms-overflow-style: none !important; scrollbar-width: none !important; }
      `}} />

      <header className="w-full flex items-center justify-end h-6 z-20">
        {!isSystemOffline && (
          <button onClick={togglePower} className={`p-2 rounded-lg border transition-all duration-500 cursor-pointer ${theme.btnClass}`}>
            <Power className="w-3.5 h-3.5" />
          </button>
        )}
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch justify-center flex-1 w-full max-w-[98vw] mx-auto h-[calc(100vh-60px)] py-1">
        
        {/* ================= 🎛️ LEFT CONTAINER ================= */}
        <LeftSidebar 
          theme={theme} 
          weather={weather} 
          systemState={systemState} 
          isSystemActive={isSystemActive} 
          sysSpecs={sysSpecs} 
          logs={logs} 
        />

        {/* ================= 🔮 CENTER FRAME ================= */}
        <section className="lg:col-span-4 flex flex-col items-center justify-center relative space-y-6 p-2 z-10 self-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            {isSystemOffline ? (
              <button onClick={togglePower} className={`w-80 h-80 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-500 ${theme.btnClass}`}>
                <Power className="w-20 h-20 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.7)]" />
              </button>
            ) : (
              <div className={`relative w-80 h-80 rounded-full flex items-center justify-center border bg-transparent transition-all duration-1000 ${theme.coreBorder}`}>
                {isSystemActive && (
                  <>
                    <div className="absolute inset-0 rounded-full border border-blue-400/30 animate-ping [animation-duration:2.5s]" />
                    <div className="absolute inset-4 rounded-full border border-cyan-400/20 animate-ping [animation-duration:3.5s]" />
                  </>
                )}
                <div className={`absolute inset-0 rounded-full border transition-all duration-500 border-dashed animate-spin [animation-duration:45s] ${theme.dashedBorder}`} />
                <div className="flex items-center justify-center gap-2.5 h-20 z-10">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 rounded-sm transition-all duration-300 ${theme.waveBg} ${isJuneSpeaking ? 'animate-pulse' : 'h-3'}`}
                      style={{ animationDelay: `${i * 0.12}s`, height: isJuneSpeaking ? `${Math.floor(Math.random() * 65) + 30}px` : undefined }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="text-center space-y-2 z-10">
            <h1 className={`text-4xl font-extrabold tracking-[0.45em] pl-[0.45em] uppercase transition-all duration-500 ${theme.titleText}`}>J.U.N.E</h1>
            <p className={`text-[9px] tracking-[0.25em] uppercase font-semibold transition-all duration-500 ${theme.statusText}`}>{theme.statusLabel}</p>
          </div>
        </section>

        {/* ================= 💻 RIGHT CONTAINER ================= */}
        <section className="lg:col-span-4 flex flex-col justify-between h-full space-y-4">
          <ChatMatrix 
            theme={theme}
            transcript={transcript}
            juneReply={juneReply}
            isSystemActive={isSystemActive}
            isJuneSpeaking={isJuneSpeaking}
            stopSpeaking={stopSpeaking}
          />

          <QuantumMetrics 
            theme={theme}
            isSystemActive={isSystemActive}
            systemState={systemState}
            isSystemOffline={isSystemOffline}
            pulseWidth={pulseWidth}
          />
        </section>

      </main>
    </div>
  );
}

export default App;