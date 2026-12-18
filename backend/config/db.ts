/**
 * MongoDB Database Connection Configuration
 *
 * Connects our Express server to MongoDB using Mongoose and process.env.MONGODB_URI.
 * Credentials are never hardcoded or logged. Includes connection state tracking,
 * error sanitization, and safe reconnect handling for database connection failures.
 */

import mongoose from 'mongoose';

export interface DatabaseStatus {
  connected: boolean;
  reason?: string;
}

let listenersRegistered = false;
let lastConnectionError: string | null = null;
let inFlightConnection: Promise<DatabaseStatus> | null = null;

/**
 * Redacts any embedded credentials from connection error messages before logging.
 */
function sanitizeErrorMessage(rawMessage: string): string {
  return rawMessage.replace(/mongodb(\+srv)?:\/\/[^@\s]+@/gi, 'mongodb$1://[redacted]@');
}

/**
 * Registers Mongoose lifecycle listeners once to handle unexpected drops or errors.
 */
function registerConnectionListeners(): void {
  if (listenersRegistered) {
    return;
  }
  listenersRegistered = true;

  mongoose.connection.on('connected', () => {
    lastConnectionError = null;
    console.log('[Database] MongoDB connection is active.');
  });

  mongoose.connection.on('error', (error: unknown) => {
    const raw = error instanceof Error ? error.message : 'Unknown MongoDB error';
    lastConnectionError = sanitizeErrorMessage(raw);
    console.error(`[Database] MongoDB connection error: ${lastConnectionError}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[Database] MongoDB disconnected.');
  });
}

/**
 * Checks whether Mongoose currently has an active connection to MongoDB.
 * readyState === 1 means connected.
 */
export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

/**
 * Returns the most recent sanitized connection error, if any.
 */
export function getLastDatabaseError(): string | null {
  return lastConnectionError;
}

/**
 * Connects to MongoDB using process.env.MONGODB_URI.
 * Gracefully handles missing URIs or connection failures without crashing the server.
 */
export async function connectDatabase(): Promise<DatabaseStatus> {
  registerConnectionListeners();

  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    lastConnectionError = 'MONGODB_URI environment variable is not configured.';
    console.warn(
      '[Database] MONGODB_URI is not set. Add it to your .env file or AI Studio Secrets.'
    );
    return {
      connected: false,
      reason: lastConnectionError,
    };
  }

  if (isDatabaseConnected()) {
    return { connected: true };
  }

  // Share an ongoing connection attempt so concurrent API calls don't double-connect
  if (inFlightConnection) {
    return inFlightConnection;
  }

  inFlightConnection = (async (): Promise<DatabaseStatus> => {
    try {
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 8000,
        socketTimeoutMS: 20000,
      });
      lastConnectionError = null;
      return { connected: true };
    } catch (error) {
      const raw = error instanceof Error ? error.message : 'Unknown connection error';
      lastConnectionError = sanitizeErrorMessage(raw);
      console.error(`[Database] Failed to connect to MongoDB: ${lastConnectionError}`);
      return {
        connected: false,
        reason: lastConnectionError,
      };
    } finally {
      inFlightConnection = null;
    }
  })();

  return inFlightConnection;
}

/**
 * Ensures an active MongoDB connection is available before running a query.
 * If a transient drop happened, tries once to reconnect via process.env.MONGODB_URI.
 */
export async function ensureDatabaseConnected(): Promise<DatabaseStatus> {
  if (isDatabaseConnected()) {
    return { connected: true };
  }
  return connectDatabase();
}
