-- Database schema for recipes table in Supabase
-- Execute this in your Supabase SQL Editor

CREATE TABLE recipes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  country text NOT NULL,
  region text NOT NULL CHECK (region IN ('Europe', 'America', 'Asia')),
  time integer NOT NULL CHECK (time > 0),
  servings integer NOT NULL CHECK (servings > 0),
  gluten_free boolean DEFAULT true,
  image text,
  ingredients jsonb NOT NULL,
  instructions text[] NOT NULL,
  techniques text[] DEFAULT '{}',
  difficulty text DEFAULT 'Easy' CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  is_user_created boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Create indexes for better performance
CREATE INDEX idx_recipes_region ON recipes(region);
CREATE INDEX idx_recipes_difficulty ON recipes(difficulty);
CREATE INDEX idx_recipes_gluten_free ON recipes(gluten_free);
CREATE INDEX idx_recipes_time ON recipes(time);
CREATE INDEX idx_recipes_is_user_created ON recipes(is_user_created);

-- Enable Row Level Security (RLS)
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view all recipes
CREATE POLICY "Anyone can view recipes" ON recipes
  FOR SELECT USING (true);

-- Policy: Anyone can insert recipes (no authentication required for now)
CREATE POLICY "Anyone can insert recipes" ON recipes
  FOR INSERT WITH CHECK (true);

-- Policy: Anyone can update recipes (no authentication required for now)
CREATE POLICY "Anyone can update recipes" ON recipes
  FOR UPDATE USING (true);

-- Policy: Anyone can delete user-created recipes
CREATE POLICY "Anyone can delete user recipes" ON recipes
  FOR DELETE USING (is_user_created = true);

-- Optional: Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_recipes_updated_at
    BEFORE UPDATE ON recipes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();