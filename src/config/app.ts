export const APP_CONFIG = {
  name: 'Voice Notes Pro',
  description: 'Record, transcribe, and manage your voice notes',
  storageKeys: {
    auth: 'voice-notes-auth-state',
    theme: 'voice-notes-theme',
  },
  features: {
    enableTranscriptions: true,
    maxRecordingDuration: 300, // 5 minutes
    supportedAudioFormats: ['audio/webm', 'audio/mp3', 'audio/wav'],
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: 30000, // 30 seconds
  },
} as const;
