import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://wbsnogsfosntjnlzdqme.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indic25vZ3Nmb3NudGpubHpkcW1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NDM1NjgsImV4cCI6MjA3ODAxOTU2OH0.pi_cWwaRn62BHYQierwQH3AWrApMG9QR0p16_RTLg-0";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
