import { bootstrapApplication } from '@angular/platform-browser';
import {
  PreloadAllModules,
  provideRouter,
  RouteReuseStrategy,
  withPreloading
} from '@angular/router';
import {
  IonicRouteStrategy,
  provideIonicAngular
} from '@ionic/angular/standalone';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { METRONOME_AUDIO_ENGINE } from './app/core/audio/metronome-audio-engine';
import { WebMetronomeAudioEngine } from './app/core/audio/web-metronome-audio-engine';

bootstrapApplication(AppComponent, {
  providers: [
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy
    },
    provideIonicAngular(),
    provideRouter(
      routes,
      withPreloading(PreloadAllModules)
    ),
    {
      provide: METRONOME_AUDIO_ENGINE,
      useExisting: WebMetronomeAudioEngine
    }
  ]
}).catch((error: unknown) => {
  console.error('Failed to bootstrap LionBeat:', error);
});