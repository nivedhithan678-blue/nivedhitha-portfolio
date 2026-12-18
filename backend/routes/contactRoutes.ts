/**
 * REST API Routes for Contact Form (/api/contact)
 *
 * Validates incoming contact form submissions and saves them to MongoDB.
 * Never fakes a successful response when the database is unavailable.
 */

import { Router, type Request, type Response, type NextFunction } from 'express';
import { ContactMessage } from '../models/ContactMessage.ts';
import { ensureDatabaseConnected } from '../config/db.ts';
import { sendContactNotificationEmail } from '../config/mailer.ts';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

/**
 * Validates and sanitizes incoming contact form payloads.
 * Checking `typeof === 'string'` prevents NoSQL operator injection (e.g. {$gt: ""}).
 */
function validateContactPayload(body: unknown): {
  valid: boolean;
  errors: ContactValidationErrors;
  cleaned?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      valid: false,
      errors: { message: 'Request body must be a valid JSON object.' },
    };
  }

  const record = body as Record<string, unknown>;
  const errors: ContactValidationErrors = {};

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim().toLowerCase() : '';
  const subject = typeof record.subject === 'string' ? record.subject.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (2 to 100 characters).';
  }

  if (!email || email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3 || subject.length > 150) {
    errors.subject = 'Please enter a subject (3 to 150 characters).';
  }

  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Please enter a message (10 to 3000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    cleaned: { name, email, subject, message },
  };
}

/**
 * POST /api/contact
 * Saves a validated contact form message to MongoDB and forwards it to Gmail via Nodemailer.
 */
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = validateContactPayload(req.body);

    if (!validation.valid || !validation.cleaned) {
      res.status(400).json({
        success: false,
        error: 'Please check the highlighted form fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    // Verify MongoDB connection (attempting reconnect if needed) and never fake success
    const dbStatus = await ensureDatabaseConnected();
    if (!dbStatus.connected) {
      res.status(503).json({
        success: false,
        error:
          dbStatus.reason && process.env.MONGODB_URI?.trim()
            ? `Database connection error: ${dbStatus.reason}`
            : 'MongoDB is not connected yet. Configure MONGODB_URI in your .env file (or Secrets) to save contact submissions to the database.',
      });
      return;
    }

    const savedMessage = await ContactMessage.create(validation.cleaned);

    const emailResult = await sendContactNotificationEmail({
      ...validation.cleaned,
      recordId: String(savedMessage._id),
    });

    if (emailResult.sent) {
      savedMessage.emailSent = true;
      await savedMessage.save();

      res.status(201).json({
        success: true,
        emailSent: true,
        message: 'Thank you! Your message has been saved and sent via email.',
        data: {
          id: savedMessage._id,
          createdAt: savedMessage.createdAt,
        },
      });
      return;
    }

    // If Gmail credentials are configured but SMTP delivery failed, surface an honest error
    if (emailResult.configured && !emailResult.sent) {
      res.status(502).json({
        success: false,
        emailSent: false,
        error:
          'Your message was saved in MongoDB, but Gmail email delivery failed. Please verify GMAIL_USER and GMAIL_APP_PASSWORD on the server.',
        data: {
          id: savedMessage._id,
          createdAt: savedMessage.createdAt,
        },
      });
      return;
    }

    // Saved to MongoDB while Gmail environment variables are not yet configured
    res.status(201).json({
      success: true,
      emailSent: false,
      message:
        'Your message has been saved to MongoDB. Configure GMAIL_USER and GMAIL_APP_PASSWORD on the server to also forward submissions to Gmail.',
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
