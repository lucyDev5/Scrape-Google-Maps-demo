export interface Business {
  place_id: string;
  name: string;
  website?: string;
  phone?: string;
  address?: string;
  category?: string;
  latitude?: number;
  longitude?: number;
  rating?: number;
  user_count?: number;
}

const categories = [
  'Restaurant',
  'Cafe',
  'Retail Store',
  'Grocery Store',
  'Gas Station',
  'Hotel',
  'Gym',
  'Salon',
  'Bank',
  'Pharmacy',
  'Bakery',
  'Bar',
  'Bookstore',
  'Clothing Store',
  'Electronics Store',
];

const cities = [
  { name: 'New York, NY', lat: 40.7128, lng: -74.0060 },
  { name: 'Los Angeles, CA', lat: 34.0522, lng: -118.2437 },
  { name: 'Chicago, IL', lat: 41.8781, lng: -87.6298 },
  { name: 'Houston, TX', lat: 29.7604, lng: -95.3698 },
  { name: 'Phoenix, AZ', lat: 33.4484, lng: -112.0740 },
  { name: 'Toronto, ON', lat: 43.6532, lng: -79.3832 },
  { name: 'Vancouver, BC', lat: 49.2827, lng: -123.1207 },
  { name: 'Miami, FL', lat: 25.7617, lng: -80.1918 },
  { name: 'Seattle, WA', lat: 47.6062, lng: -122.3321 },
  { name: 'Boston, MA', lat: 42.3601, lng: -71.0589 },
];

const businessNames = [
  'The Coffee House',
  'Green Valley Market',
  'Downtown Bistro',
  'Urban Fitness Center',
  'Main Street Pharmacy',
  'Golden Gate Bakery',
  'Sunset Grill',
  'The Book Nook',
  'Fashion Forward',
  'Tech Hub Electronics',
];

function generatePhoneNumber(): string {
  const areaCode = Math.floor(Math.random() * 900) + 100;
  const prefix = Math.floor(Math.random() * 900) + 100;
  const line = Math.floor(Math.random() * 9000) + 1000;
  return `(${areaCode}) ${prefix}-${line}`;
}

function generateWebsite(businessName: string): string {
  const slug = businessName.toLowerCase().replace(/\s+/g, '');
  return `https://www.${slug}.com`;
}

export function generateDemoBusinesses(count: number): Business[] {
  const businesses: Business[] = [];

  for (let i = 0; i < count; i++) {
    const city = cities[Math.floor(Math.random() * cities.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const baseName = businessNames[Math.floor(Math.random() * businessNames.length)];
    const name = `${baseName} - ${city.name}`;
    const streetNumber = Math.floor(Math.random() * 9000) + 100;
    const streets = ['Main St', 'Oak Ave', 'Maple Dr', 'Park Blvd', 'Cedar Ln'];
    const street = streets[Math.floor(Math.random() * streets.length)];

    businesses.push({
      place_id: `demo_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      website: Math.random() > 0.3 ? generateWebsite(name) : undefined,
      phone: generatePhoneNumber(),
      address: `${streetNumber} ${street}, ${city.name}`,
      category,
      latitude: city.lat + (Math.random() - 0.5) * 0.1,
      longitude: city.lng + (Math.random() - 0.5) * 0.1,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      user_count: Math.floor(Math.random() * 500) + 10,
    });
  }

  return businesses;
}
