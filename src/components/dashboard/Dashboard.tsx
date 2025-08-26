'use client';

'use client';

import { useState } from 'react';
import AudioRecorder from '@/components/recorder/AudioRecorder';
import RecordingsList from '@/components/recorder/RecordingsList';
import { ClientRecording } from '@/types';
import { toast } from 'sonner';
import { apiClient } from '@/lib/api-client';

export default function Dashboard() {
  const [recordings, setRecordings] = useState<ClientRecording[]>([]);

  const uploadRecording = async (recording: ClientRecording) => {
    setRecordings((prev) =>
      prev.map((r) =>
        r.id === recording.id ? { ...r, uploadStatus: 'uploading' } : r
      )
    );

    try {
      const formData = new FormData();
      formData.append('audio', recording.audioBlob, `${recording.id}.webm`);

                  await apiClient.post('recordings', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setRecordings((prev) =>
        prev.map((r) =>
          r.id === recording.id ? { ...r, uploadStatus: 'success' } : r
        )
      );
      toast.success('Recording uploaded successfully!');
    } catch (error) {
      console.error('Upload failed:', error);
      setRecordings((prev) =>
        prev.map((r) =>
          r.id === recording.id ? { ...r, uploadStatus: 'error' } : r
        )
      );
      toast.error('Failed to upload recording.');
    }
  };

  const addRecording = (blob: Blob) => {
    const newRecording: ClientRecording = {
      id: crypto.randomUUID(),
      audioURL: URL.createObjectURL(blob),
      audioBlob: blob,
      uploadStatus: 'idle',
    };
    setRecordings((prev) => [...prev, newRecording]);
    uploadRecording(newRecording);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Voice Notes</h1>
          <form action="/auth/signout" method="post">
            <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded-md text-sm hover:bg-gray-700">
              Sign Out
            </button>
          </form>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <AudioRecorder onRecordingComplete={addRecording} />
          <RecordingsList recordings={recordings} onRetryUpload={uploadRecording} />
        </div>
      </main>
    </div>
  );
}
