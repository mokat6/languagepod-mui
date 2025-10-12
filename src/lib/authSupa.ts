import { supabase } from "./supabaseClient";

export const authClient = {
  signup: async ({ email, password }: { email: string; password: string }) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) console.error("Error signing up: ", error.message);
  },
  signin: async ({ email, password }: { email: string; password: string }) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) console.error("Error signing in: ", error.message);
  },
};
