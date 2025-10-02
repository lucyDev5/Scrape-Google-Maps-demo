import type { Database } from './database.types';

type Business = Database['public']['Tables']['businesses']['Row'];

export function exportToCSV(businesses: Business[]): void {
  const headers = [
    'Business Name',
    'Website',
    'Phone',
    'Address',
    'Category',
    'Latitude',
    'Longitude',
    'Rating',
    'Review Count',
    'Created At',
  ];

  const csvRows = [
    headers.join(','),
    ...businesses.map(business => [
      `"${business.name.replace(/"/g, '""')}"`,
      business.website ? `"${business.website}"` : '',
      business.phone ? `"${business.phone}"` : '',
      business.address ? `"${business.address.replace(/"/g, '""')}"` : '',
      business.category ? `"${business.category}"` : '',
      business.latitude || '',
      business.longitude || '',
      business.rating || '',
      business.user_count || '',
      new Date(business.created_at).toISOString(),
    ].join(',')),
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `businesses_export_${Date.now()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
