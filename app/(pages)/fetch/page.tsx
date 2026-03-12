'use client';
import { useDigimon } from '@/context/context';
import { fetchDigimon } from '@/dataservices/dataservices';
import { Button } from 'flowbite-react';
import Link from 'next/link';
import { useState } from 'react';

export default function FetchPage() {

const { setDigimon } = useDigimon();

const [digimonName, setDigimonName] = useState<string>("")

const handleDigimonFetch = async () => {

  const digimonData = await fetchDigimon(digimonName);
console.log(digimonData);
  setDigimon(digimonData);
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <Link  href="/" className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-medium" >
          ← Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Fetch Digimon</h1>
          <p className="text-gray-600 mb-8">
            Search for a Digimon and save it to context
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="digimon" className="block text-sm font-medium text-gray-700 mb-2">
                Digimon Name
              </label>
              <input
                id="digimon"
                type="text"
                onChange={(e) => setDigimonName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchDigimon(digimonName)}
                placeholder="e.g., Agumon, Gabumon, Patamon"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <Button onClick={handleDigimonFetch} className="w-fullpy-3 px-6 rounded-lg " >
              Fetch Digimon
            </Button>

            <Link href="/display" className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg text-center" >
              Go to Display Page →
            </Link>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">How it works:</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Fetch a Digimon from the API on this page</li>
              <li>• Data is stored in Context using useDigimon()</li>
              <li>• Navigate to Display page to see the data</li>
              <li>• No props needed - Context shares the state!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
