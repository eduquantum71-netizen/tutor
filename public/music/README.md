# Music Instructions

## Cara Mengganti Lagu

Untuk mengganti lagu dengan "Elliot James Reay - I Think They Call This Love":

1. **Download file lagu** dalam format MP3
2. **Rename file** menjadi: `elliot-james-reay-i-think-they-call-this-love.mp3`
3. **Place file** di folder ini: `/public/music/`
4. **Update source URL** di file `/src/app/page.tsx` pada baris 117:

```typescript
src="/music/elliot-james-reay-i-think-they-call-this-love.mp3"
```

## Current Setup

Saat ini website menggunakan:
- **URL Streaming**: SoundHelix demo track
- **Auto-play**: Musik akan mulai otomatis setelah 1 detik
- **Loop**: Musik akan diulang secara otomatis
- **Controls**: Play/pause, mute/unmute, progress bar

## Audio Features

- ✅ Auto-play dengan fallback untuk browser policy
- ✅ Progress bar interaktif
- ✅ Time display (current/total)
- ✅ Play/Pause control
- ✅ Mute/Unmute control
- ✅ Loop otomatis
- ✅ Responsive design
- ✅ Glassmorphism UI untuk audio player