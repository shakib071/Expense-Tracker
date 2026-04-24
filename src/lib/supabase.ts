import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ygnsnfyphixeitfwtgjb.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnbnNuZnlwaGl4ZWl0Znd0Z2piIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NjY5NzAsImV4cCI6MjA5MjU0Mjk3MH0.oqKbGJOXipytUfG2kvAaz_Zn0CVIBRWleSykPStHG_k";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
