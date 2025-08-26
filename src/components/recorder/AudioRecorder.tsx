'use client';

import { AudioRecorder as VoiceRecorder } from 'react-audio-voice-recorder';

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
}

export default function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
  const addAudioElement = (blob: Blob) => {
    onRecordingComplete(blob);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md flex flex-col items-center justify-center">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Record Audio</h2>
      <VoiceRecorder
        onRecordingComplete={addAudioElement}
        audioTrackConstraints={{
          noiseSuppression: true,
          echoCancellation: true,
        }}
        downloadOnSavePress={false}
        downloadFileExtension="webm"
      />
    </div>
  );
}
