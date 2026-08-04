import { Component, inject, OnDestroy } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonRange,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import {
  METRONOME_AUDIO_ENGINE,
  MetronomeSound
} from '../core/audio/metronome-audio-engine';

interface PrototypeSection {
  name: string;
  bars: number;
  bpm: number;
  timeSignature: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonBadge,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonRange,
    IonTitle,
    IonToolbar
  ]
})
export class HomePage implements OnDestroy {
  private readonly audioEngine = inject(METRONOME_AUDIO_ENGINE);

  readonly minimumBpm = 20;
  readonly maximumBpm = 300;
  readonly beatsPerBar = 4;

  bpm = 120;
  currentBeat = 1;
  isPlaying = false;
  isInitializingAudio = false;
  audioError?: string;

  readonly sections: PrototypeSection[] = [
    {
      name: 'Count-in',
      bars: 1,
      bpm: 120,
      timeSignature: '4/4'
    },
    {
      name: 'Intro',
      bars: 2,
      bpm: 120,
      timeSignature: '4/4'
    },
    {
      name: 'Verse 1',
      bars: 4,
      bpm: 120,
      timeSignature: '4/4'
    },
    {
      name: 'Chorus',
      bars: 8,
      bpm: 128,
      timeSignature: '6/8'
    }
  ];

  private playbackTimer?: ReturnType<typeof setTimeout>;

  ngOnDestroy(): void {
    this.stop();
  }

  increaseBpm(): void {
    this.setBpm(this.bpm + 1);
  }

  decreaseBpm(): void {
    this.setBpm(this.bpm - 1);
  }

  onBpmChanged(event: CustomEvent): void {
    const value = Number(event.detail.value);

    if (!Number.isFinite(value)) {
      return;
    }

    this.setBpm(value);
  }

  async togglePlayback(): Promise<void> {
    if (this.isPlaying) {
      this.pause();
      return;
    }

    await this.start();
  }

  pause(): void {
    this.clearPlaybackTimer();
    this.audioEngine.stop();
    this.isPlaying = false;
  }

  stop(): void {
    this.clearPlaybackTimer();
    this.audioEngine.stop();

    this.isPlaying = false;
    this.currentBeat = 1;
  }

  async testSound(sound: MetronomeSound): Promise<void> {
    try {
      this.audioError = undefined;
      this.isInitializingAudio = true;

      await this.audioEngine.initialize();

      this.audioEngine.schedule(
        sound,
        this.audioEngine.currentTime
      );
    } catch (error: unknown) {
      this.handleAudioError(error);
    } finally {
      this.isInitializingAudio = false;
    }
  }

  async testScheduledBar(): Promise<void> {
    try {
      this.audioError = undefined;
      this.isInitializingAudio = true;

      await this.audioEngine.initialize();

      const secondsPerBeat = 60 / this.bpm;
      const startsAt = this.audioEngine.currentTime + 0.1;

      this.audioEngine.schedule('accent', startsAt);

      for (let beat = 1; beat < this.beatsPerBar; beat++) {
        this.audioEngine.schedule(
          'click',
          startsAt + secondsPerBeat * beat
        );
      }
    } catch (error: unknown) {
      this.handleAudioError(error);
    } finally {
      this.isInitializingAudio = false;
    }
  }

  private async start(): Promise<void> {
    if (this.isPlaying || this.isInitializingAudio) {
      return;
    }

    try {
      this.audioError = undefined;
      this.isInitializingAudio = true;

      await this.audioEngine.initialize();

      this.isPlaying = true;
      this.playCurrentBeat();
    } catch (error: unknown) {
      this.isPlaying = false;
      this.handleAudioError(error);
    } finally {
      this.isInitializingAudio = false;
    }
  }

  private playCurrentBeat(): void {
    if (!this.isPlaying) {
      return;
    }

    const sound: MetronomeSound =
      this.currentBeat === 1
        ? 'accent'
        : 'click';

    this.audioEngine.schedule(
      sound,
      this.audioEngine.currentTime
    );

    const millisecondsPerBeat = 60_000 / this.bpm;

    this.playbackTimer = setTimeout(() => {
      this.currentBeat =
        this.currentBeat >= this.beatsPerBar
          ? 1
          : this.currentBeat + 1;

      this.playCurrentBeat();
    }, millisecondsPerBeat);
  }

  private setBpm(value: number): void {
    this.bpm = Math.min(
      this.maximumBpm,
      Math.max(this.minimumBpm, Math.round(value))
    );

    if (this.isPlaying) {
      this.clearPlaybackTimer();

      const millisecondsPerBeat = 60_000 / this.bpm;

      this.playbackTimer = setTimeout(
        () => this.playCurrentBeat(),
        millisecondsPerBeat
      );
    }
  }

  private clearPlaybackTimer(): void {
    if (this.playbackTimer !== undefined) {
      clearTimeout(this.playbackTimer);
      this.playbackTimer = undefined;
    }
  }

  private handleAudioError(error: unknown): void {
    this.audioError =
      error instanceof Error
        ? error.message
        : 'An unknown audio error occurred.';

    console.error('LionBeat audio error:', error);
  }
}