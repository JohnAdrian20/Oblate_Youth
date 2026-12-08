import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Lightweight backend API middleware (/api/contact) for recording and inspecting
 * Join / Contact submissions during development & preview.
 * Temporary recipient email: adrilux0720@gmail.com
 */
function contactBackendPlugin(): Plugin {
  const handleContactRequest = async (req: any, res: any, next: () => void) => {
    if (req.url !== '/api/contact' || req.method !== 'POST') {
      next();
      return;
    }

    let raw = '';
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString('utf-8');
    });

    req.on('end', async () => {
      try {
        const body = JSON.parse(raw || '{}');
        const recipient =
          process.env.CONTACT_RECIPIENT_EMAIL || body.recipient || 'adrilux0720@gmail.com';

        const entry = {
          id: `sub_${Date.now()}`,
          submittedAt: new Date().toISOString(),
          recipient,
          fullName: String(body.fullName || '').trim(),
          email: String(body.email || '').trim(),
          phone: String(body.phone || '').trim(),
          age: String(body.age || '').trim(),
          parish: String(body.parish || '').trim(),
          interest: String(body.interestLabel || body.interest || '').trim(),
          message: String(body.message || '').trim(),
        };

        const storeDir = path.resolve(process.cwd(), 'server');
        const storeFile = path.join(storeDir, 'submissions.json');
        await fs.mkdir(storeDir, { recursive: true });

        let existing: unknown[] = [];
        try {
          const prev = await fs.readFile(storeFile, 'utf-8');
          const parsed = JSON.parse(prev);
          if (Array.isArray(parsed)) existing = parsed;
        } catch {
          // First submission creates submissions.json
        }

        existing.unshift(entry);
        await fs.writeFile(storeFile, JSON.stringify(existing, null, 2), 'utf-8');

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: true, recipient, id: entry.id }));
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: false, error: 'Invalid submission payload' }));
      }
    });
  };

  return {
    name: 'oblate-youth-contact-backend',
    configureServer(server) {
      server.middlewares.use(handleContactRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleContactRequest);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), contactBackendPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
