import { createClient } from '@supabase/supabase-js';

// Initialize Supabase. Requires these env vars to be set in .env.local or Netlify.
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || ''; // Fallback to anon if service missing for some reason

// Create a single supabase client for interacting with your database
// IMPORTANT: Because we removed NEXT_PUBLIC_, this client should ONLY be imported in Server Components or API Routes.
export const supabase = createClient(supabaseUrl, supabaseServiceKey);

export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone: string;
  answers: Record<string, string>;
  createdAt?: string;
}

/**
 * Saves a lead to the Supabase "leads" table.
 * Ensure your Supabase project has a "leads" table with:
 * name (text), email (text), phone (text), answers (jsonb)
 */
export async function saveLead(leadData: Omit<Lead, 'id' | 'createdAt'>) {
  if (!supabaseUrl || !supabaseServiceKey) {
    const errorMsg = "CRITICAL: Supabase credentials (SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY) are missing. Check Netlify/Local environment variables.";
    console.error(errorMsg);
    throw new Error("Database configuration error. Lead was not saved.");
  }

  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        name: leadData.name,
        email: leadData.email,
        phone: leadData.phone,
        answers: leadData.answers,
      }
    ])
    .select();

  if (error) {
    console.error("Supabase insert error:", error);
    throw new Error(`Failed to save lead: ${error.message}`);
  }

  return data ? data[0] : null;
}

export async function getLeads() {
  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("CRITICAL: Supabase credentials missing. Cannot fetch leads.");
    return [];
  }

  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    return [];
  }

  return data || [];
}
