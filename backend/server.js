import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { createClient } from '@supabase/supabase-js';

const app = express();
const port = Number(process.env.PORT || 5000);
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials are missing. Contact submissions will fail until .env is configured.');
}

const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
app.use(cors({ origin: clientOrigin }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));

app.post('/api/contact', async (request, response) => {
  const { name, email, message } = request.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return response.status(400).json({ message: 'Name, email, and message are required.' });
  }
  if (name.trim().length > 100 || email.trim().length > 254 || message.trim().length > 5000) {
    return response.status(400).json({ message: 'Please keep the form fields within their length limits.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return response.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (!supabase) return response.status(500).json({ message: 'Contact service is not configured.' });

  try {
    const { error } = await supabase.from('contacts').insert({ name: name.trim(), email: email.trim(), message: message.trim() });
    if (error) {
      console.error('Supabase insert failed:', error.message);
      return response.status(500).json({ message: 'Unable to save your message right now.' });
    }
    return response.status(200).json({ message: 'Message received.' });
  } catch (error) {
    console.error('Contact request failed:', error);
    return response.status(500).json({ message: 'Unable to save your message right now.' });
  }
});

app.listen(port, () => console.log(`Portfolio API listening on port ${port}`));
