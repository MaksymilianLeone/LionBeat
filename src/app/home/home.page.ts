import { Component, OnDestroy, signal } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonRange,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline,
  musicalNotesOutline,
  pauseOutline,
  playOutline,
  removeOutline,
  stopOutline
} from 'ionicons/icons';

interface PrototypeSection {
  name: string;
  bars: number;
  bpm: number;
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
    IonFooter,
    IonHeader,
    IonIcon,
    IonRange,
    IonTitle,
    IonToolbar
  ]
})
export class HomePage implements OnDestroy {
  readonly minimumBpm = 20;
  readonly maximumBpm = 300;
  readonly beatsPerBar = 4;

  readonly bpm = signal(120);
  readonly currentBeat = signal(1);
  readonly isPlaying = signal(false);

  readonly sections: PrototypeSection[] = [
    { name: 'Intro', bars: 4, bpm: 100 },
    { name: 'Verse', bars: 8, bpm: 120 },
    { name: 'Chorus', bars: 8, bpm: 140 },
    { name: 'Outro', bars: 4, bpm: 100 }
  ];

  private timerId?: ReturnType<typeof setInterval>;

  constructor() {
    addIcons({
      addOutline,
      musicalNotesOutline,
      pauseOutline,
      playOutline,
      removeOutline,
      stopOutline
    });
  }

  increaseBpm(): void {
    this.setBpm(this.bpm() + 1);
  }

  decreaseBpm(): void {
    this.setBpm(this.bpm() - 1);
  }

  onBpmChanged(event: CustomEvent): void {
    const value = Number(event.detail.value);
    this.setBpm(value);
  }

  togglePlayback(): void {
    this.isPlaying() ? this.pause() : this.start();
  }

  stop(): void {
    this.clearTimer();
    this.isPlaying.set(false);
    this.currentBeat.set(1);
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private start(): void {
    if (this.isPlaying()) {
      return;
    }

    this.isPlaying.set(true);
    this.schedulePrototypeTimer();
  }

  private pause(): void {
    this.clearTimer();
    this.isPlaying.set(false);
  }

  private setBpm(value: number): void {
    const normalizedBpm = Math.min(
      this.maximumBpm,
      Math.max(this.minimumBpm, Math.round(value))
    );

    this.bpm.set(normalizedBpm);

    if (this.isPlaying()) {
      this.schedulePrototypeTimer();
    }
  }

  private schedulePrototypeTimer(): void {
    this.clearTimer();

    const millisecondsPerBeat = 60_000 / this.bpm();

    this.timerId = setInterval(() => {
      this.currentBeat.update(current =>
        current >= this.beatsPerBar ? 1 : current + 1
      );
    }, millisecondsPerBeat);
  }

  private clearTimer(): void {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
      this.timerId = undefined;
    }
  }
}