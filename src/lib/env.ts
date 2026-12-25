import "server-only";

export class SupabaseEnvironmentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseEnvironmentError";
  }
}

export type SupabaseEnv = {
  supabaseUrl: string;
  anonKey: string;
  serviceRoleKey?: string;
  siteUrl?: string;
};

export function getSupabaseEnv(options: { requireServiceRole?: boolean } = {}): SupabaseEnv {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || undefined;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || undefined;

  if (!supabaseUrl) {
    throw new SupabaseEnvironmentError("Missing NEXT_PUBLIC_SUPABASE_URL in environment.");
  }
  if (!anonKey) {
    throw new SupabaseEnvironmentError(
      "Missing NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) in environment.",
    );
  }
  if (options.requireServiceRole && !serviceRoleKey) {
    throw new SupabaseEnvironmentError("Missing SUPABASE_SERVICE_ROLE_KEY in environment.");
  }
  if (!isValidUrl(supabaseUrl)) {
    throw new SupabaseEnvironmentError("Invalid NEXT_PUBLIC_SUPABASE_URL in environment.");
  }
  if (siteUrl && !isValidUrl(siteUrl)) {
    throw new SupabaseEnvironmentError("Invalid NEXT_PUBLIC_SITE_URL in environment.");
  }

  return { supabaseUrl, anonKey, serviceRoleKey, siteUrl };
}

function isValidUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
