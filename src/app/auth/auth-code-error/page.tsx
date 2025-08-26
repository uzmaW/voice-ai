import Link from 'next/link';

export default function AuthCodeError() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="max-w-md w-full text-center p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-red-600">Authentication Error</h1>
        <p className="mt-4 text-gray-700">
          Something went wrong during the authentication process. Please try signing in again.
        </p>
        <Link href="/login" className="mt-6 inline-block px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700">
          Return to Login
        </Link>
      </div>
    </div>
  );
}
