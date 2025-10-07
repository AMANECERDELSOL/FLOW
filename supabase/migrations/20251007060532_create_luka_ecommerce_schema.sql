/*
  # Luka Natural Elegance E-commerce Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text, category name)
      - `slug` (text, URL-friendly identifier)
      - `description` (text, optional description)
      - `created_at` (timestamptz)
    
    - `products`
      - `id` (uuid, primary key)
      - `name` (text, product name)
      - `slug` (text, URL-friendly identifier)
      - `description` (text, product description)
      - `short_description` (text, brief summary)
      - `price` (numeric, product price)
      - `category_id` (uuid, foreign key to categories)
      - `image_url` (text, main product image from Postimage)
      - `gallery_images` (jsonb, array of additional image URLs)
      - `benefits` (jsonb, array of product benefits)
      - `ingredients` (text, product ingredients)
      - `usage_instructions` (text, how to use)
      - `whatsapp_tip` (text, personalized message for WhatsApp)
      - `stock_status` (text, in_stock/out_of_stock/limited)
      - `featured` (boolean, is featured product)
      - `sort_order` (integer, display order)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `product_id` (uuid, foreign key to products)
      - `product_name` (text, snapshot of product name)
      - `product_price` (numeric, snapshot of price)
      - `quantity` (integer)
      - `status` (text, pending/contacted/completed/cancelled)
      - `notes` (text, optional customer notes)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for categories and products
    - Authenticated write access for orders
    - Admin-only access for product/category management

  3. Important Notes
    - Products support up to 100 items in catalog
    - Images hosted externally via Postimage for optimal performance
    - Each product has personalized WhatsApp tip for customer engagement
    - Gallery images stored as JSONB array for flexibility
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  short_description text DEFAULT '',
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  image_url text NOT NULL,
  gallery_images jsonb DEFAULT '[]'::jsonb,
  benefits jsonb DEFAULT '[]'::jsonb,
  ingredients text DEFAULT '',
  usage_instructions text DEFAULT '',
  whatsapp_tip text DEFAULT '',
  stock_status text DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock', 'out_of_stock', 'limited')),
  featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_price numeric(10,2) NOT NULL,
  quantity integer DEFAULT 1 CHECK (quantity > 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'completed', 'cancelled')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

-- Products policies (public read)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

-- Orders policies (customers can create orders)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
  ('Cuidado Facial', 'cuidado-facial', 'Productos para el cuidado y rejuvenecimiento facial'),
  ('Sérum & Tratamientos', 'serum-tratamientos', 'Tratamientos intensivos y sérums especializados'),
  ('Cuidado Corporal', 'cuidado-corporal', 'Productos para el cuidado integral del cuerpo'),
  ('Colección Natural', 'coleccion-natural', 'Línea de productos 100% naturales')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, slug, description, short_description, price, category_id, image_url, benefits, whatsapp_tip, featured) 
SELECT 
  'Sérum Iluminador C-Radiance',
  'serum-iluminador-c-radiance',
  'Sérum concentrado con vitamina C que ilumina, unifica el tono y aporta luminosidad radiante a tu piel. Fórmula ligera de rápida absorción.',
  'Ilumina y unifica el tono con vitamina C pura',
  1250.00,
  id,
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
  '["Ilumina la piel instantáneamente", "Reduce manchas oscuras", "Antioxidante potente", "Textura ligera y sedosa"]'::jsonb,
  '¡Hola! Soy Lourdes de Luka Natural Elegance 🌺. Veo que elegiste nuestro Sérum Iluminador C-Radiance, ¡excelente para conseguir esa piel luminosa! Un tip: aplícalo por las mañanas antes de tu protector solar para potenciar su efecto...',
  true
FROM categories WHERE slug = 'serum-tratamientos'
ON CONFLICT (slug) DO NOTHING;