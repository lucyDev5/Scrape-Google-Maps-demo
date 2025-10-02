import { useState } from 'react';
import { Database, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { generateDemoBusinesses } from '../lib/demoData';

interface GenerateDataSectionProps {
  onDataGenerated: () => void;
}

export function GenerateDataSection({ onDataGenerated }: GenerateDataSectionProps) {
  const [count, setCount] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const handleGenerate = async () => {
    if (count < 1 || count > 1000) {
      setMessage('Please enter a number between 1 and 1000');
      return;
    }

    setIsGenerating(true);
    setMessage('');

    try {
      const businesses = generateDemoBusinesses(count);

      const batchSize = 100;
      let inserted = 0;

      for (let i = 0; i < businesses.length; i += batchSize) {
        const batch = businesses.slice(i, i + batchSize);
        const { error } = await supabase.from('businesses').insert(batch);

        if (error) throw error;
        inserted += batch.length;
      }

      setMessage(`Successfully generated ${inserted} demo businesses!`);
      onDataGenerated();
    } catch (error) {
      console.error('Error generating data:', error);
      setMessage('Error generating data. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <Database className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Generate Demo Data</h2>
      </div>

      <p className="text-gray-600 mb-4">
        Generate realistic demo business data for testing purposes. This creates sample businesses
        with names, addresses, phone numbers, and other typical business information.
      </p>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1">
          <label htmlFor="count" className="block text-sm font-medium text-gray-700 mb-1">
            Number of businesses (1-1000)
          </label>
          <input
            id="count"
            type="number"
            min="1"
            max="1000"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isGenerating}
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Data'
          )}
        </button>
      </div>

      {message && (
        <div className={`p-3 rounded-lg ${message.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {message}
        </div>
      )}
    </div>
  );
}
