import { createClient } from '@supabase/supabase-js';

// ⚠️ METTEZ VOS VRAIES INFOS ICI
const supabaseUrl = "https://aewyhfmwflkgitjmcjjw.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFld3loZm13ZmxrZ2l0am1jamp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4NzA2MTYsImV4cCI6MjEwOTQ0NjYxNn0.YV1RqasSVrXX-uuZylI2dPjQokkiP-G01af8YyW9mKc";

export const supabase = createClient(supabaseUrl, supabaseKey);