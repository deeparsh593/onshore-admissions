import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ikuagovkynpbjyieeaox.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrdWFnb3ZreW5wYmp5aWVlYW94Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NDkwMjMsImV4cCI6MjExMTQyNTAyM30.paEKUE1aYv44RoTK_su087Fzy1eIO9lRRBl8z0lxpjc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
