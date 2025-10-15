import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Appraiser = {
  id: string;
  email: string;
  full_name: string;
  license_no?: string;
  affiliations?: string[];
  phone?: string;
  firm?: string;
  address?: string;
  jurisdiction?: string;
  signature_image_url?: string;
  standard_disclaimers?: string;
  created_at: string;
  updated_at: string;
};

export type Client = {
  id: string;
  name: string;
  contact_email?: string;
  contact_phone?: string;
  address?: string;
  created_at: string;
};

export type Appraisal = {
  id: string;
  appraiser_id: string;
  client_id?: string;
  report_title: string;
  report_date: string;
  valuation_date: string;
  value_type: 'FMV' | 'MCV' | 'Insurance' | 'Other';
  intended_use?: string;
  status: 'draft' | 'ready_for_review' | 'signed' | 'archived';
  currency: string;
  notes?: string;
  created_at: string;
  updated_at: string;
};

export type Artwork = {
  id: string;
  appraisal_id: string;
  artist: string;
  title: string;
  year?: string;
  medium?: string;
  dimensions?: string;
  signature?: string;
  condition_grade?: string;
  provenance?: any[];
  exhibition_history?: any[];
  catalogue_raisonne?: string;
  narrative?: string;
  opinion_of_value: number;
  images?: any[];
  created_at: string;
};

export type Comp = {
  id: string;
  appraisal_id: string;
  artwork_id?: string;
  sale_house?: string;
  sale_date?: string;
  sale_name?: string;
  lot_number?: string;
  price_hammer?: number;
  buyers_premium?: number;
  currency?: string;
  price_usd?: number;
  medium?: string;
  dimensions?: string;
  condition_notes?: string;
  image_url?: string;
  source_url?: string;
  citation?: string;
  created_at: string;
};

export type BibliographyEntry = {
  id: string;
  appraisal_id: string;
  entry: string;
  source_url?: string;
  added_by?: string;
  created_at: string;
};
