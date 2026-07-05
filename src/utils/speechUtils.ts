export const speakText = (
  text: string, 
  setIsJuneSpeaking: (speaking: boolean) => void,
  isSpeakingRef: React.MutableRefObject<boolean>,
  recognitionRef: React.MutableRefObject<any>,
  stateRef: React.MutableRefObject<string>,
  safeStartRecognition: () => void
) => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  
  const cleanText = text.replace(/\*/g, "").replace(/#/g, "");
  const utterance = new SpeechSynthesisUtterance(cleanText);
  
  utterance.rate = 1.25;

  const voices = window.speechSynthesis.getVoices();
  const premiumVoice = voices.find(v => v.lang === "en-US");
  if (premiumVoice) utterance.voice = premiumVoice;

  utterance.onstart = () => {
    isSpeakingRef.current = true;
    setIsJuneSpeaking(true);
    if (recognitionRef.current) { 
      try { recognitionRef.current.stop(); } catch(e){} 
    }
  };

  utterance.onend = () => {
    isSpeakingRef.current = false;
    setIsJuneSpeaking(false);
    if (stateRef.current !== 'OFFLINE') {
      setTimeout(() => { safeStartRecognition(); }, 400);
    }
  };

  window.speechSynthesis.speak(utterance);
};