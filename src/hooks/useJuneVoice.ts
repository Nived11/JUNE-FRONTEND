import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import type  { TerminalLog, SystemState } from "../types/june";
import { speakText } from "../utils/speechUtils";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export function useJuneVoice() {
  const [systemState, setSystemState] = useState<SystemState>('STANDBY');
  const [transcript, setTranscript] = useState("");
  const [juneReply, setJuneReply] = useState("");
  const [isJuneSpeaking, setIsJuneSpeaking] = useState(false);
  const [logs, setLogs] = useState<TerminalLog[]>([]);

  const socketRef = useRef<Socket | null>(null);
  const recognitionRef = useRef<any>(null);
  const isSpeakingRef = useRef<boolean>(false);
  const isListeningRef = useRef<boolean>(false); 
  
  const stateRef = useRef(systemState);
  useEffect(() => { stateRef.current = systemState; }, [systemState]);

  const safeStartRecognition = () => {
    if (!recognitionRef.current || stateRef.current === 'OFFLINE' || isSpeakingRef.current) return;
    if (isListeningRef.current) return; 
    try {
      recognitionRef.current.start();
    } catch (e) {}
  };

  const triggerJuneSpeech = (text: string) => {
    speakText(text, setIsJuneSpeaking, isSpeakingRef, recognitionRef, stateRef, safeStartRecognition);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsJuneSpeaking(false);
    isSpeakingRef.current = false;
    
    setTimeout(() => { safeStartRecognition(); }, 300);
  };

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socketRef.current = socket;

    socket.on('terminal-log', (newLog: TerminalLog) => {
      setLogs((prev) => [...prev, newLog].slice(-25));
    });

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => { isListeningRef.current = true; };

      rec.onresult = (event: any) => {
        const currentResultIndex = event.resultIndex;
        const speechToText = event.results[currentResultIndex][0].transcript.trim();
        const lowerSpeech = speechToText.toLowerCase();
        const currentMode = stateRef.current;

        if (currentMode === 'STANDBY') {
          if (lowerSpeech.includes("june wakeup") || lowerSpeech.includes("wakeup") || lowerSpeech.includes("wake up")) {
            setSystemState('ACTIVE');
            setTranscript(speechToText);
            setJuneReply("Systems online Sir. Command interface ready.");
            triggerJuneSpeech("Systems online Sir. Command interface ready.");
          }
          return;
        }

        if (currentMode === 'ACTIVE') {
          setTranscript(speechToText);

          if (lowerSpeech.includes("june sleep") || lowerSpeech.includes("sleep mode")) {
            setSystemState('STANDBY');
            setJuneReply("Understood Sir. June sleep initialized.");
            triggerJuneSpeech("Understood Sir. June sleep initialized.");
            socket.emit("clear-memory");
            return;
          }

          if (lowerSpeech.includes("june power off") || lowerSpeech.includes("power off") || lowerSpeech.includes("powerof")) {
            setSystemState('OFFLINE');
            setJuneReply("Shutting down mainframe core. Systems offline, Sir.");
            triggerJuneSpeech("Shutting down mainframe core. Systems offline, Sir.");
            try { rec.stop(); } catch(e){}
            socket.emit("clear-memory");
            return;
          }

          setJuneReply("");
          socket.emit('user-message', speechToText);
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech recognition error:", e.error);
        if (e.error === 'aborted') isListeningRef.current = false; 
      };

      rec.onend = () => {
        isListeningRef.current = false;
        if (stateRef.current !== 'OFFLINE' && !isSpeakingRef.current) {
          setTimeout(() => { safeStartRecognition(); }, 1000);
        }
      };

      recognitionRef.current = rec;
      setTimeout(() => { safeStartRecognition(); }, 1000);
    }
    
    socket.on('june-stop-audio', () => {
      stopSpeaking();
    });

    socket.on("june-reply-chunk", (chunk: string) => { setJuneReply((prev) => prev + chunk); });

    socket.on("june-reply-end", () => {
      const fullSpeechBox = document.getElementById("june-speech-payload")?.innerText || "";
      if (fullSpeechBox.trim()) triggerJuneSpeech(fullSpeechBox);
    });

    socket.on("june-proactive-alert", (text: string) => { setJuneReply(text); triggerJuneSpeech(text); });
    socket.on("june-voice-error", (text: string) => { setJuneReply(text); triggerJuneSpeech(text); });

    return () => { socket.disconnect(); };
  }, []);

  const togglePower = () => {
    if (!recognitionRef.current) return;
    if (systemState === 'OFFLINE') {
      setSystemState('STANDBY');
      setTranscript("");
      setJuneReply("");
      setLogs((prev) => [...prev, { timestamp: new Date().toLocaleTimeString(), type: 'info', message: '[SYS] INTERFACE ENGAGED. ENTERING STANDBY.' }]);
      setTimeout(() => { safeStartRecognition(); }, 500);
    } else {
      setSystemState('OFFLINE');
      isListeningRef.current = false;
      try { recognitionRef.current.stop(); } catch(e){}
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
  };

  return { systemState, transcript, juneReply, isJuneSpeaking, logs, togglePower, stopSpeaking };
}