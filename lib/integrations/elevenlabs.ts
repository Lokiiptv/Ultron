export class ElevenLabsAdapter {
  private apiKey: string | undefined;
  private voiceId: string;
  private modelId: string;

  constructor() {
    this.apiKey = process.env.ELEVENLABS_API_KEY;
    // Default multilingual voice ID that speaks Hindi + English well (e.g. Adam / Rachel / George)
    this.voiceId = process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";
    this.modelId = process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2";
  }

  isLive(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  getVoiceId(): string {
    return this.voiceId;
  }

  getModelId(): string {
    return this.modelId;
  }

  async textToSpeechStream(text: string): Promise<{ stream: ReadableStream | null; buffer?: ArrayBuffer; isDemo: boolean }> {
    if (this.isLive()) {
      try {
        const url = `https://api.elevenlabs.io/v1/text-to-speech/${this.voiceId}/stream`;
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": this.apiKey!,
          },
          body: JSON.stringify({
            text,
            model_id: this.modelId,
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.8,
            },
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`ElevenLabs TTS Error ${response.status}: ${errorText}`);
        }

        if (response.body) {
          return { stream: response.body, isDemo: false };
        }
      } catch (err: any) {
        console.warn("ElevenLabs live TTS failed, falling back to demo mode:", err.message);
      }
    }

    // Demo Mode: Generate a tiny valid silent/synthesized MP3 or signal Web Speech
    return {
      stream: null,
      isDemo: true,
    };
  }

  async speechToText(audioBlob: Blob): Promise<{ text: string; isDemo: boolean }> {
    if (this.isLive()) {
      try {
        const formData = new FormData();
        formData.append("file", audioBlob, "audio.webm");
        formData.append("model_id", "scribe_v1");

        const response = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
          method: "POST",
          headers: {
            "xi-api-key": this.apiKey!,
          },
          body: formData,
        });

        if (response.ok) {
          const data = await response.json();
          return { text: data.text || "", isDemo: false };
        }
      } catch (err: any) {
        console.warn("ElevenLabs STT fallback error:", err.message);
      }
    }

    return {
      text: "Aaj ka briefing do",
      isDemo: true,
    };
  }
}

export const elevenlabsAdapter = new ElevenLabsAdapter();
