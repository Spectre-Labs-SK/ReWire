export type RewiredSupabaseConfig = {
  url: string;
  anonKey: string;
};

export type RewiredSupabaseClient = {
  readonly config: RewiredSupabaseConfig;
};

export function createRewiredSupabaseClient(config: RewiredSupabaseConfig): RewiredSupabaseClient {
  if (!config.url || !config.anonKey) {
    throw new Error("ReWired Supabase config requires url and anonKey.");
  }

  return { config };
}
