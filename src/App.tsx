import { useEffect, useState } from 'react';
import { MapPin, AlertCircle } from 'lucide-react';
import { supabase } from './lib/supabase';
import { GenerateDataSection } from './components/GenerateDataSection';
import { BusinessTable } from './components/BusinessTable';
import type { Database } from './lib/database.types';

type Business = Database['public']['Tables']['businesses']['Row'];

function App() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBusinesses(data || []);
    } catch (err) {
      console.error('Error fetching businesses:', err);
      setError('Failed to load businesses. Please check your database connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from('businesses').delete().eq('id', id);

      if (error) throw error;
      setBusinesses(businesses.filter(b => b.id !== id));
    } catch (err) {
      console.error('Error deleting business:', err);
      setError('Failed to delete business.');
    }
  };

  const handleClearAll = async () => {
    if (!confirm('Are you sure you want to delete all businesses? This cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase.from('businesses').delete().neq('id', '00000000-0000-0000-0000-000000000000');

      if (error) throw error;
      setBusinesses([]);
    } catch (err) {
      console.error('Error clearing businesses:', err);
      setError('Failed to clear businesses.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Business Data Collection Demo</h1>
          </div>
          <p className="text-gray-600 max-w-3xl">
            A demonstration of legal business data collection and management. Generate demo business data,
            store it in a database, and export to CSV format. In production, this would integrate with
            Google Places API or other legal data sources.
          </p>
        </header>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-800 font-medium">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <GenerateDataSection onDataGenerated={fetchBusinesses} />

          {loading ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading businesses...</p>
            </div>
          ) : (
            <BusinessTable
              businesses={businesses}
              onDelete={handleDelete}
              onClearAll={handleClearAll}
            />
          )}
        </div>

        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-2">Legal Data Collection</h3>
            <p className="text-sm text-blue-800 mb-3">
              This demo uses generated data. For real business data collection, consider these legal options:
            </p>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Google Places API - Official API for business information</li>
              <li>Yelp Fusion API - Business data with reviews and ratings</li>
              <li>Licensed data providers - SafeGraph, Factual, and similar services</li>
              <li>Public business registries - Government-provided business databases</li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
