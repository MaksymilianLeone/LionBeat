import { TimeSignature } from './time-signature.model';

export interface SongSection {
  id: string;
  name: string;
  bars: number;
  bpm: number;
  timeSignature: TimeSignature;
  subdivision: number;
}