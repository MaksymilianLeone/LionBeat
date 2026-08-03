# 🦁 LionBeat

![Status](https://img.shields.io/badge/status-🚧%20Work%20in%20Progress-orange)

LionBeat is a cross-platform metronome built for musicians who need more than a simple click track.

Instead of setting a single BPM and pressing play, LionBeat allows you to build an entire song structure with different tempos, time signatures and section lengths.

For example:

```
Intro    | 4 bars | 90 BPM
Verse    | 8 bars | 120 BPM
Chorus   | 8 bars | 140 BPM
Bridge   | 4 bars | 100 BPM
Solo     | 16 bars | 160 BPM
```

The goal is to create a metronome that follows your music—not the other way around.

---

# Why?

As a drummer I often practice songs that change tempo or time signature.

Most metronome apps only support a fixed BPM, forcing you to stop playback and manually change settings.

LionBeat aims to solve that problem by allowing complete song arrangements that can simply be loaded and played.

---

# Planned Features

- 🥁 Song structure editor
- ⏱ Individual BPM per section
- 🎼 Different time signatures
- 🔊 Accent beats
- 🎵 Count-in
- 📂 Save and load songs
- ☁ Cloud synchronization
- 🎧 Practice mode
- 📱 Android & iOS apps
- 🌍 Web version

---

# Planned Architecture

```
Angular
│
├── UI
│
├── Features
│   ├── Song Builder
│   ├── Metronome
│   ├── Song Library
│   └── Settings
│
├── Core
│   ├── Audio Engine
│   ├── Sequencer
│   ├── Models
│   └── Services
│
└── Shared
    ├── Components
    ├── Pipes
    └── Utilities
```

---

# Technology Stack

- Angular
- Ionic
- Capacitor
- TypeScript
- RxJS

Future:

- ASP.NET Core API
- PostgreSQL
- Azure

---

# Current Status

🚧 Early development.

The current focus is building the core metronome engine before moving on to the song builder UI.

---

# About

LionBeat is a personal passion project created by Maks Leone and Michal Bruder.

It combines two things I enjoy most:

- software development
- drumming

The project is also an opportunity to learn new technologies while building something I genuinely want to use myself.
