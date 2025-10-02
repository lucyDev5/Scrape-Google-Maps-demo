/*
  # Create businesses table for demo data collection

  1. New Tables
    - `businesses`
      - `id` (uuid, primary key) - Unique identifier
      - `place_id` (text, unique) - Google Places ID (or demo ID)
      - `name` (text) - Business name
      - `website` (text, nullable) - Business website URL
      - `phone` (text, nullable) - Phone number
      - `address` (text, nullable) - Full address
      - `category` (text, nullable) - Business category/type
      - `latitude` (numeric, nullable) - Location latitude
      - `longitude` (numeric, nullable) - Location longitude
      - `rating` (numeric, nullable) - Business rating
      - `user_count` (integer, nullable) - Number of reviews
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `businesses` table
    - Add policy for public read access (demo purposes)
    - Add policy for authenticated users to insert/update/delete
  
  3. Indexes
    - Index on place_id for fast lookups
    - Index on category for filtering
    - Index on created_at for sorting

  4. Notes
    - This demo table structure matches typical business directory data
    - Can store data from APIs or manually entered demo data
    - Supports export to CSV format
*/

-- Create businesses table
CREATE TABLE IF NOT EXISTS businesses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  place_id text UNIQUE NOT NULL,
  name text NOT NULL,
  website text,
  phone text,
  address text,
  category text,
  latitude numeric,
  longitude numeric,
  rating numeric,
  user_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;

-- Public can view all businesses (demo purposes)
CREATE POLICY "Anyone can view businesses"
  ON businesses
  FOR SELECT
  USING (true);

-- Authenticated users can insert businesses
CREATE POLICY "Authenticated users can insert businesses"
  ON businesses
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update businesses
CREATE POLICY "Authenticated users can update businesses"
  ON businesses
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete businesses
CREATE POLICY "Authenticated users can delete businesses"
  ON businesses
  FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_businesses_place_id ON businesses(place_id);
CREATE INDEX IF NOT EXISTS idx_businesses_category ON businesses(category);
CREATE INDEX IF NOT EXISTS idx_businesses_created_at ON businesses(created_at DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_businesses_updated_at ON businesses;
CREATE TRIGGER update_businesses_updated_at
  BEFORE UPDATE ON businesses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
