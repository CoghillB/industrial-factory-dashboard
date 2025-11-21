// app/page.tsx
'use client'

// Note: In Next.js 15, useActionState is the new name for useFormState. 
// If you are on Next 14, use 'react-dom' import { useFormState } from 'react-dom';
import { useState } from 'react'; // Using simple state for compatibility
import { calculateDropAction } from './actions/calculate';
import AmperageChart from '@/components/AmperageChart';

export default function Dashboard() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  // Wrapper to handle the Server Action
  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setError(null);
    setResult(null);

    // Call the Server Action directly
    const response = await calculateDropAction(null, formData);

    if (response.success && response.data) {
      setResult(response.data);
    } else if (response.error) {
      setError(response.error);
    }
    setIsPending(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-3xl font-bold text-gray-900">Southwire Feeder Monitor</h1>
          <p className="text-gray-600">Industrial Precision & Real-Time Telemetry</p>
        </header>

        {/* SECTION 1: Real-Time Monitor */}
        <section>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Live Feeder Status (Line 4)</h2>
          <AmperageChart />
        </section>

        {/* SECTION 2: Precision Calculator */}
        <section className="bg-white p-6 rounded shadow border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Voltage Drop Calculator</h2>
          
          <form action={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Input: Length */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Length (Feet)</label>
              <input 
                name="length" 
                type="number" 
                defaultValue="500"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required 
              />
            </div>

            {/* Input: Current */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Current (Amps)</label>
              <input 
                name="current" 
                type="number" 
                defaultValue="400"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required 
              />
            </div>

            {/* Input: Resistance */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Resistance (Ω/kft)</label>
              <input 
                name="resistance" 
                type="number" 
                step="0.001" 
                defaultValue="0.029"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required 
              />
            </div>

            <div className="md:col-span-3">
              <button 
                type="submit" 
                disabled={isPending}
                className="w-full bg-blue-900 text-white py-2 px-4 rounded hover:bg-blue-800 disabled:bg-gray-400"
              >
                {isPending ? 'Calculating (Secure)...' : 'Calculate Drop'}
              </button>
            </div>
          </form>

          {/* Results Display */}
          <div className="mt-6 p-4 bg-gray-100 rounded border border-gray-200">
            <h3 className="text-sm font-medium text-gray-500">Calculation Result</h3>
            {result && (
              <p className="text-3xl font-mono text-green-600 font-bold mt-1">
                {result} Volts
              </p>
            )}
            {error && (
              <p className="text-lg text-red-600 font-bold mt-1">
                Error: {error}
              </p>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}