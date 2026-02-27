
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";

export class GeminiLiveManager {
  private session: any = null;
  private audioContext: AudioContext | null = null;
  private processor: ScriptProcessorNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private stream: MediaStream | null = null;
  private onMessageCallback: (msg: any) => void;
  private onErrorCallback: (err: any) => void;
  private isConnected: boolean = false;

  constructor(onMessage: (msg: any) => void, onError: (err: any) => void) {
    this.onMessageCallback = onMessage;
    this.onErrorCallback = onError;
  }

  async connect() {
    if (this.isConnected) return;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Optimization: Using the specific native audio model for lowest latency
      this.session = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are a real-time infrastructure auditor. Respond concisely and technically to voice input.",
        },
        callbacks: {
          onopen: () => {
            this.isConnected = true;
            this.startMic();
          },
          onmessage: (message: LiveServerMessage) => {
            this.onMessageCallback(message);
          },
          onerror: (error: any) => {
            this.isConnected = false;
            this.onErrorCallback(error);
          },
          onclose: () => {
            this.isConnected = false;
            this.stopMic();
          }
        }
      });
    } catch (error) {
      this.onErrorCallback(error);
    }
  }

  private async startMic() {
    try {
      this.audioContext = new AudioContext({ sampleRate: 16000 }); // Optimization: Match model sample rate (16kHz)
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.source = this.audioContext.createMediaStreamSource(this.stream);
      
      // Optimization: ScriptProcessorNode with small buffer for low latency
      // Note: AudioWorklet is preferred but ScriptProcessor is more compatible for a quick lab
      this.processor = this.audioContext.createScriptProcessor(2048, 1, 1);
      
      this.processor.onaudioprocess = (e) => {
        if (!this.isConnected || !this.session) return;

        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = this.floatTo16BitPCM(inputData);
        const base64Data = this.base64Encode(pcmData);

        this.session.sendRealtimeInput({
          media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      };

      this.source.connect(this.processor);
      this.processor.connect(this.audioContext.destination);
    } catch (error) {
      this.onErrorCallback(error);
    }
  }

  private stopMic() {
    if (this.processor) {
      this.processor.disconnect();
      this.processor = null;
    }
    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  disconnect() {
    if (this.session) {
      this.session.close();
      this.session = null;
    }
    this.isConnected = false;
    this.stopMic();
  }

  // Optimization: Efficient float32 to int16 conversion
  private floatTo16BitPCM(float32Array: Float32Array): Int16Array {
    const buffer = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      buffer[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return buffer;
  }

  private base64Encode(buffer: Int16Array): string {
    const uint8Array = new Uint8Array(buffer.buffer);
    let binary = '';
    for (let i = 0; i < uint8Array.byteLength; i++) {
      binary += String.fromCharCode(uint8Array[i]);
    }
    return btoa(binary);
  }
}
