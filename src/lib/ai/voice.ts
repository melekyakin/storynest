const VOICE_MAP: Record<string, string> = {
  FEMALE: "nova",
  MALE: "onyx",
  GRANDMA: "shimmer",
  GRANDPA: "echo",
  FAIRY: "shimmer",
  ROBOT: "echo",
  ANIMAL: "fable",
};

const LANGUAGE_HINTS: Record<string, string> = {
  TURKISH: "tr",
  ENGLISH: "en",
  GERMAN: "de",
  ARABIC: "ar",
  FRENCH: "fr",
  SPANISH: "es",
};

export function getOpenAIVoice(voiceType: string): string {
  return VOICE_MAP[voiceType] || "nova";
}

export function estimateSpeechDuration(text: string, language: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const wpm = language === "TURKISH" ? 125 : 140;
  const seconds = Math.ceil((words / wpm) * 60);
  return Math.max(5, Math.min(seconds + 2, 90));
}

export interface NarrationResult {
  audio: string;
  estimatedDuration: number;
}

export async function generateNarrationAudio(
  text: string,
  voiceType: string,
  language: string,
  apiKey?: string
): Promise<NarrationResult | null> {
  if (!apiKey || !text.trim()) return null;

  const estimatedDuration = estimateSpeechDuration(text, language);

  try {
    const response = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "tts-1-hd",
        input: text.slice(0, 4096),
        voice: getOpenAIVoice(voiceType),
        response_format: "mp3",
        speed: 1.0,
      }),
      signal: AbortSignal.timeout(60000),
    });

    if (!response.ok) {
      console.error("TTS error:", await response.text());
      return null;
    }

    const buffer = await response.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");
    return {
      audio: `data:audio/mpeg;base64,${base64}`,
      estimatedDuration,
    };
  } catch (err) {
    console.error("TTS generation failed:", err);
    return null;
  }
}

export function getSpeechLang(language: string): string {
  const hint = LANGUAGE_HINTS[language];
  if (!hint) return "tr-TR";
  const locales: Record<string, string> = {
    tr: "tr-TR",
    en: "en-US",
    de: "de-DE",
    ar: "ar-SA",
    fr: "fr-FR",
    es: "es-ES",
  };
  return locales[hint] || "en-US";
}

export function speakWithBrowser(
  text: string,
  language: string,
  rate = 0.9,
  onEnd?: () => void
): SpeechSynthesisUtterance | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getSpeechLang(language);
  utterance.rate = rate;
  utterance.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  const langPrefix = getSpeechLang(language).split("-")[0];
  const voice =
    voices.find((v) => v.lang.startsWith(langPrefix) && v.localService) ||
    voices.find((v) => v.lang.startsWith(langPrefix));
  if (voice) utterance.voice = voice;

  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopBrowserSpeech() {
  if (typeof window !== "undefined") {
    window.speechSynthesis.cancel();
  }
}
