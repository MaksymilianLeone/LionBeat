import { Injectable } from '@angular/core';
import {
  MetronomeAudioEngine,
  MetronomeSound
} from './metronome-audio-engine';

@Injectable({
  providedIn: 'root'
})
export class WebMetronomeAudioEngine
  implements MetronomeAudioEngine {

  private audioContext?: AudioContext;

  private clickBuffer?: AudioBuffer;
  private accentBuffer?: AudioBuffer;

  private readonly activeSources = new Set<AudioBufferSourceNode>();

  private initializationPromise?: Promise<void>;

  get currentTime(): number {
    return this.audioContext?.currentTime ?? 0;
  }

  initialize(): Promise<void> {
    if (!this.initializationPromise) {
      this.initializationPromise = this.initializeInternal();
    }

    return this.initializationPromise;
  }

  schedule(sound: MetronomeSound, atTime: number): void {
    const context = this.requireAudioContext();
    const buffer = this.getBuffer(sound);

    const source = context.createBufferSource();

    source.buffer = buffer;
    source.connect(context.destination);

    source.addEventListener(
      'ended',
      () => {
        this.activeSources.delete(source);
        source.disconnect();
      },
      { once: true }
    );

    this.activeSources.add(source);

    const safeStartTime = Math.max(atTime, context.currentTime);

    source.start(safeStartTime);
  }

  stop(): void {
    for (const source of this.activeSources) {
      try {
        source.stop();
      } catch {
        // A source may already have finished or been stopped.
      }

      source.disconnect();
    }

    this.activeSources.clear();
  }

  private async initializeInternal(): Promise<void> {
    const AudioContextConstructor =
      window.AudioContext ??
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextConstructor) {
      throw new Error(
        'The Web Audio API is not supported by this browser.'
      );
    }

    this.audioContext ??= new AudioContextConstructor();

    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }

    const [clickBuffer, accentBuffer] = await Promise.all([
      this.loadAudioBuffer('assets/audio/click.wav'),
      this.loadAudioBuffer('assets/audio/accent.wav')
    ]);

    this.clickBuffer = clickBuffer;
    this.accentBuffer = accentBuffer;
  }

  private async loadAudioBuffer(path: string): Promise<AudioBuffer> {
    const context = this.requireAudioContext();

    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(
        `Failed to load audio sample "${path}". ` +
        `HTTP status: ${response.status}`
      );
    }

    const encodedAudio = await response.arrayBuffer();

    return context.decodeAudioData(encodedAudio);
  }

  private requireAudioContext(): AudioContext {
    if (!this.audioContext) {
      throw new Error(
        'The metronome audio engine has not been initialized.'
      );
    }

    return this.audioContext;
  }

  private getBuffer(sound: MetronomeSound): AudioBuffer {
    const buffer =
      sound === 'accent'
        ? this.accentBuffer
        : this.clickBuffer;

    if (!buffer) {
      throw new Error(
        `The "${sound}" sample has not been loaded.`
      );
    }

    return buffer;
  }
}