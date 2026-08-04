import { InjectionToken } from '@angular/core';

export type MetronomeSound = 'click' | 'accent';

export interface MetronomeAudioEngine {
  initialize(): Promise<void>;

  readonly currentTime: number;

  schedule(sound: MetronomeSound, atTime: number): void;

  stop(): void;
}

export const METRONOME_AUDIO_ENGINE =
  new InjectionToken<MetronomeAudioEngine>(
    'MetronomeAudioEngine'
  );