import { createClient as createSupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Criar uma única instância do Supabase para toda a aplicação
export const supabase = createSupabaseClient(supabaseUrl, supabaseAnonKey);

// Manter a função createClient para compatibilidade, mas retornar a mesma instância
export const createClient = () => {
  return supabase;
}; 