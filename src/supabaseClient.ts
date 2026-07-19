import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vilnffjnycbwjruyflxp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZpbG5mZmpueWNid2pydXlmbHhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzOTc0MDQsImV4cCI6MjA5Njk3MzQwNH0.QYMR-m_7AKA8SrHNBBBOSAu1j8YS7jUwjIl9__E6F8I';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);