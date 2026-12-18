/**
 * Express Error Handling & 404 Middleware
 *
 * Ensures API routes always return clean JSON error responses
 * without leaking internal stack traces to users in production.
 */

import type { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';

export function apiNotFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: 'The requested API endpoint does not exist.',
  });
}

export function apiErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Handle Mongoose validation errors cleanly
  if (err instanceof mongoose.Error.ValidationError) {
    const fieldErrors: Record<string, string> = {};
    for (const [field, detail] of Object.entries(err.errors)) {
      fieldErrors[field] = detail.message;
    }
    res.status(400).json({
      success: false,
      error: 'Validation failed. Please review your input.',
      fieldErrors,
    });
    return;
  }

  // Handle malformed JSON request bodies
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      success: false,
      error: 'Invalid JSON payload in request body.',
    });
    return;
  }

  // Handle MongoDB connection/network failures cleanly
  if (
    err instanceof mongoose.Error &&
    (err.name === 'MongooseServerSelectionError' ||
      err.name === 'MongoNetworkError' ||
      err.name === 'MongoServerSelectionError')
  ) {
    res.status(503).json({
      success: false,
      error: 'Database is temporarily unavailable. Please try again in a moment.',
    });
    return;
  }

  console.error('[API Error]', err);
  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred. Please try again later.',
  });
}
