'use client';

import Link from 'next/link';

export default function DisplayPage() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="inline-block mb-6 text-purple-600 hover:text-purple-800 font-medium">
          ← Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Display Digimon</h1>
          <p className="text-gray-600 mb-8">
            View the Digimon data from context
          </p>

            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Digimon Data</h3>
              <p className="text-gray-600 mb-6">
                Go to the Fetch page to search for a Digimon first
              </p>
              <Link href="/fetch" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200" >
                Go to Fetch Page
              </Link>
            </div>

          <div className="mt-8 p-4 bg-purple-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">useContext Demo:</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• This page uses useDigimon() hook</li>
              <li>• Accesses the same context as Fetch page</li>
              <li>• No data passed through props or URL params</li>
              <li>• State is shared across the entire app!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
