
import { supabase } from "@/lib/supabase";
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { create } from "zustand";

interface AuthState {
  user: any | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  loadUser: () => Promise<void>;
  signInWithGoogle: () => Promise<string | null>;
}

WebBrowser.maybeCompleteAuthSession();

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  loadUser: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    set({ user: session?.user ?? null, loading: false });
  },
  signUp: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return error.message;
    set({ user: data?.user });
    return null;
  },
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return error.message;
    set({ user: data?.user });
    return null;
  },
  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },
  signInWithGoogle: async () => {
    const redirectUri = makeRedirectUri({
      scheme: 'expensetracker',
      path: 'auth/callback',
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectUri,
        skipBrowserRedirect: true,
      },
    });

    if (error) return error.message;

    // Open Google login in browser
    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUri);

    if (result.type === "success") {
      // Extract token from URL and set session
      const { data: sessionData } = await supabase.auth.getSession();
      set({ user: sessionData.session?.user ?? null });
      return null;
    }

    return "Google login cancelled";
  },
}));

export default useAuthStore;
