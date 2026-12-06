export function speakGerman(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/\[.*?\]/g, '').replace(/[„“"]/g, '').trim();
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'de-DE';
    utterance.rate = 0.92;

    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (deVoice) {
      utterance.voice = deVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Silent fallback if browser restricts speech synthesis
  }
}
