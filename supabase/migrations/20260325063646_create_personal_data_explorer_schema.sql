/*
  # Personal Data Value Explorer - Initial Schema

  ## Overview
  This migration sets up the complete database schema for the Personal Data Value Explorer application.
  Users can track their personal data categories, see their monetary value, and manage consent settings.

  ## New Tables
  
  ### `profiles`
  - `id` (uuid, primary key, references auth.users)
  - `email` (text)
  - `full_name` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  - `theme_preference` (text, default 'dark')
  
  ### `data_categories`
  - `id` (uuid, primary key)
  - `name` (text, unique) - Category name (e.g., "Location Data")
  - `description` (text) - Description of the data type
  - `icon` (text) - Icon identifier for UI
  - `base_value` (numeric) - Base monthly value in dollars
  - `color` (text) - Color hex code for UI
  - `created_at` (timestamptz)
  
  ### `user_data_selections`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `category_id` (uuid, references data_categories)
  - `is_enabled` (boolean, default false) - Whether user has this data
  - `volume_level` (text, default 'medium') - low, medium, high
  - `consent_given` (boolean, default false) - Whether user consents to share
  - `monthly_value` (numeric) - Calculated monthly value
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `value_history`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `total_monthly_value` (numeric)
  - `total_yearly_value` (numeric)
  - `categories_count` (integer)
  - `consent_count` (integer)
  - `recorded_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Users can only read/write their own data
  - data_categories table is readable by all authenticated users
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  theme_preference text DEFAULT 'dark'
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create data_categories table
CREATE TABLE IF NOT EXISTS data_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  base_value numeric NOT NULL DEFAULT 0,
  color text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE data_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view data categories"
  ON data_categories FOR SELECT
  TO authenticated
  USING (true);

-- Create user_data_selections table
CREATE TABLE IF NOT EXISTS user_data_selections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES data_categories(id) ON DELETE CASCADE,
  is_enabled boolean DEFAULT false,
  volume_level text DEFAULT 'medium',
  consent_given boolean DEFAULT false,
  monthly_value numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, category_id)
);

ALTER TABLE user_data_selections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own data selections"
  ON user_data_selections FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own data selections"
  ON user_data_selections FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own data selections"
  ON user_data_selections FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own data selections"
  ON user_data_selections FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create value_history table
CREATE TABLE IF NOT EXISTS value_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  total_monthly_value numeric DEFAULT 0,
  total_yearly_value numeric DEFAULT 0,
  categories_count integer DEFAULT 0,
  consent_count integer DEFAULT 0,
  recorded_at timestamptz DEFAULT now()
);

ALTER TABLE value_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own value history"
  ON value_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own value history"
  ON value_history FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert default data categories
INSERT INTO data_categories (name, description, icon, base_value, color) VALUES
  ('Location Data', 'Your real-time location, travel patterns, and places visited', 'MapPin', 8.50, '#10b981'),
  ('Contact Information', 'Email, phone number, and mailing address', 'Mail', 5.25, '#3b82f6'),
  ('Browsing History', 'Websites visited, search queries, and online behavior', 'Globe', 12.75, '#8b5cf6'),
  ('Purchase History', 'Shopping behavior, transaction data, and payment preferences', 'ShoppingCart', 15.50, '#f59e0b'),
  ('Health & Fitness', 'Activity data, health metrics, and wellness information', 'Heart', 18.00, '#ef4444'),
  ('Social Media Data', 'Posts, likes, connections, and social interactions', 'Users', 10.25, '#ec4899'),
  ('Device Information', 'Device type, OS, app usage, and technical specifications', 'Smartphone', 6.75, '#06b6d4'),
  ('Preferences & Interests', 'Likes, dislikes, hobbies, and personal interests', 'Star', 7.50, '#14b8a6'),
  ('Demographics', 'Age, gender, education, occupation, and household info', 'User', 9.00, '#a855f7'),
  ('Financial Data', 'Income level, credit score, and financial behavior', 'DollarSign', 20.00, '#f97316')
ON CONFLICT (name) DO NOTHING;
