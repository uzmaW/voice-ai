export type Recording = {
  id: string;
  user_id: string;
  title: string | null;
  description: string | null;
  duration_seconds: number;
  file_size_bytes: number;
  mime_type: string;
  storage_path: string;
  transcription_status: 'pending' | 'completed' | 'failed';
  transcription_text: string | null;
  transcription_metadata: any | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
};

/**
 * Represents a recording that has been made on the client but not yet uploaded.
 */
export type ClientRecording = {
  id: string; // A temporary client-side ID, e.g., from crypto.randomUUID()
  audioURL: string; // A local blob URL for the audio
  audioBlob: Blob; // The actual audio data
  uploadStatus: 'uploading' | 'success' | 'error' | 'idle';
};
