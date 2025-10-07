import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  category_id: string;
  image_url: string;
  gallery_images: string[];
  benefits: string[];
  ingredients: string;
  usage_instructions: string;
  whatsapp_tip: string;
  stock_status: 'in_stock' | 'out_of_stock' | 'limited';
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  created_at: string;
};

export type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  product_id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  status: 'pending' | 'contacted' | 'completed' | 'cancelled';
  notes: string;
  created_at: string;
};
