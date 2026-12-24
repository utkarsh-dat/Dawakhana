import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabaseEnabled = process.env.NEXT_PUBLIC_SUPABASE_ENABLED !== "false";

const missingConfiguration = () => {
	throw new Error("Supabase client is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
};

export const supabase = supabaseEnabled && supabaseUrl && supabaseAnonKey
	? createClient(supabaseUrl, supabaseAnonKey)
	: new Proxy({} as ReturnType<typeof createClient>, {
		get: missingConfiguration,
	});

export default supabase;
