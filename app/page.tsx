'use client';

import { useDigimon } from '@/context/context';
import Link from 'next/link';

export default function Home() {

  const { digimon } = useDigimon();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-8">
      <main className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              useContext Demo
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Learn how to share state across different pages using React Context API
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Link
              href="/fetch"
              className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="text-4xl mb-4">🔍</div>
              <h2 className="text-2xl font-bold mb-2">Fetch Page</h2>
              <p className="text-blue-100">
                Search for a Digimon and save it to context
              </p>
              <div className="mt-4 text-sm font-semibold">
                Click to fetch →
              </div>
            </Link>

            <Link
              href="/display"
              className="group bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="text-4xl mb-4">📺</div>
              <h2 className="text-2xl font-bold mb-2">Display Page</h2>
              <p className="text-purple-100">
                View the Digimon data from context
              </p>
              <div className="mt-4 text-sm font-semibold">
                Click to display →
              </div>
            </Link>
          </div>

          {
            digimon && (
              <div>
                <p className='text-green-800 font-semibold'>{digimon.name}</p>
              </div>
            )
          }
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">How it works:</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start">
                <p><strong>DigimonContext</strong> stores the Digimon data globally</p>
              </div>
              <div className="flex items-start">
                <p><strong>Fetch page</strong> calls the API and saves data to context</p>
              </div>
              <div className="flex items-start">
                <p><strong>Display page</strong> reads the same data from context</p>
              </div>
              <div className="flex items-start">
                <p><strong>No props needed</strong> - both pages use useDigimon() hook!</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
