import { createClient } from '@supabase/supabase-js';

// --- CONFIGURAÇÃO DO BANCO DE DADOS (SUPABASE) ---
// 1. Crie uma conta em https://supabase.com
// 2. Crie um novo projeto.
// 3. Vá em Settings > API para pegar a URL e a KEY (anon/public).
// 4. Substitua os valores abaixo:

const SUPABASE_URL = 'https://lftiozrkrvolgicipxlg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmdGlvenJrcnZvbGdpY2lweGxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0OTM4MTAsImV4cCI6MjA3OTA2OTgxMH0.xBhpx6rXWSRverOtXa1bb8XgFfdRxzX_uSnbiWlYJpI';

// Inicializa a conexão
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// NOTA: Para funcionar, você deve criar uma tabela chamada 'leads' no Supabase
// com as colunas: product_name (text), pix_key (text), whatsapp (text).
// Lembre-se de configurar as Policies (RLS) para permitir INSERT público.