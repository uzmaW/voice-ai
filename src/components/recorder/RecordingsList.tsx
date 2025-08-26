'use client';

import { ClientRecording } from '@/types';
import { UploadCloud, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';

interface RecordingsListProps {
  recordings: ClientRecording[];
  onRetryUpload: (recording: ClientRecording) => void;
}

const StatusIcon = ({ status }: { status: ClientRecording['uploadStatus'] }) => {
  switch (status) {
    case 'uploading':
      return <UploadCloud className="text-blue-500 animate-pulse" />;
    case 'success':
      return <CheckCircle className="text-green-500" />;
    case 'error':
      return <AlertTriangle className="text-red-500" />;
    default:
      return null;
  }
};

export default function RecordingsList({ recordings, onRetryUpload }: RecordingsListProps) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">New Recordings</h2>
      {recordings.length > 0 ? (
        <div className="space-y-4">
          {recordings.map((recording) => (
            <div key={recording.id} className="p-4 border rounded-lg flex items-center justify-between">
              <audio src={recording.audioURL} controls className="flex-grow mr-4" />
              <div className="flex items-center space-x-2">
                <StatusIcon status={recording.uploadStatus} />
                {recording.uploadStatus === 'error' && (
                  <button 
                    onClick={() => onRetryUpload(recording)} 
                    className="p-2 rounded-full hover:bg-gray-100"
                    title="Retry Upload"
                  >
                    <RefreshCw className="h-5 w-5 text-gray-600" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No new recordings. Use the recorder above to create one.</p>
      )}
    </div>
  );
}
