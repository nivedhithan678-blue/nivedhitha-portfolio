/**
 * Main Full-Stack Server Entry Point (server.ts)
 *
 * This Express server handles:
 *  1. Connecting to MongoDB via Mongoose
 *  2. Serving REST API endpoints (/api/health, /api/projects, /api/contact)
 *  3. Serving the frontend (Vite dev middleware in development, static dist/ in production)
 */

import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  connectDatabase,
  getLastDatabaseError,
  isDatabaseConnected,
} from './backend/config/db.ts';
import projectRoutes, { seedProjectsIfEmpty } from './backend/routes/projectRoutes.ts';
import contactRoutes from './backend/routes/contactRoutes.ts';
import { apiNotFoundHandler, apiErrorHandler } from './backend/middleware/errorHandler.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  // Trust reverse proxy headers when deployed behind platforms like Cloud Run, Render, or Railway
  app.set('trust proxy', true);

  // Parse incoming JSON payloads safely with a size limit
  app.use(express.json({ limit: '100kb' }));

  // Connect to MongoDB and seed starter project templates if the collection is empty
  const dbStatus = await connectDatabase();
  if (dbStatus.connected) {
    await seedProjectsIfEmpty();
  }

  // Health check endpoint (reports server and database connection status without exposing secrets)
  app.get('/api/health', (_req, res) => {
    const connected = isDatabaseConnected();
    res.json({
      status: 'ok',
      database: connected ? 'connected' : 'not_connected',
      databaseConfigured: Boolean(process.env.MONGODB_URI?.trim()),
      databaseError: connected ? null : getLastDatabaseError(),
      timestamp: new Date().toISOString(),
    });
  });

  // Mount REST API routes
  app.use('/api/projects', projectRoutes);
  app.use('/api/contact', contactRoutes);

  // Handle unmatched /api/* routes and server errors cleanly
  app.use('/api', apiNotFoundHandler);
  app.use('/api', apiErrorHandler);

  // Serve frontend application
  if (!isProduction) {
    // Development mode: attach Vite middleware so frontend changes update seamlessly
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: serve the compiled Vite build from /dist
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`[Server] Running on http://localhost:${port}`);
  });
}

startServer();
