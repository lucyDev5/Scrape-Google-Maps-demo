import { Download, Trash2, ExternalLink, Phone, MapPin } from 'lucide-react';
import type { Database } from '../lib/database.types';
import { exportToCSV } from '../lib/exportUtils';

type Business = Database['public']['Tables']['businesses']['Row'];

interface BusinessTableProps {
  businesses: Business[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function BusinessTable({ businesses, onDelete, onClearAll }: BusinessTableProps) {
  const handleExport = () => {
    exportToCSV(businesses);
  };

  if (businesses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500 text-lg">No businesses in database yet. Generate some demo data to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Business Directory</h2>
          <p className="text-sm text-gray-600 mt-1">Total: {businesses.length} businesses</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={onClearAll}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Business Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {businesses.map((business) => (
              <tr key={business.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{business.name}</div>
                  {business.website && (
                    <a
                      href={business.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Website
                    </a>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                    {business.category || 'N/A'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {business.phone && (
                    <div className="flex items-center gap-1 text-sm text-gray-900">
                      <Phone className="w-3 h-3 text-gray-400" />
                      {business.phone}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {business.address && (
                    <div className="flex items-start gap-1 text-sm text-gray-600 max-w-xs">
                      <MapPin className="w-3 h-3 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{business.address}</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {business.rating && (
                      <span className="font-medium">{business.rating.toFixed(1)}</span>
                    )}
                    {business.user_count && (
                      <span className="text-gray-500 text-xs ml-1">({business.user_count})</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onDelete(business.id)}
                    className="text-red-600 hover:text-red-800 transition-colors"
                    title="Delete business"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
