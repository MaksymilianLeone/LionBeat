export interface AudioEngine {
  initialize(): Promise<void>;

  start(): void;

  stop(): void;

  setTempo(bpm: number): void;
}