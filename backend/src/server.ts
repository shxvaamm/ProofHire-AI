import app from './app.js';
import { env, isSupabaseConfigured } from './config/env.js';

const port = Number(env.PORT) || 5000;

app.listen(port, () => {
  console.log(`ProofHire AI backend running on http://localhost:${port}`);
  if (!isSupabaseConfigured) {
    console.warn(
      'WARNING: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set. Protected routes will return 503.'
    );
  }
});
