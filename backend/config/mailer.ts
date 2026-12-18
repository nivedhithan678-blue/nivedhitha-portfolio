/**
 * Gmail Email Delivery Helper (Nodemailer)
 *
 * Sends contact form notifications to your Gmail inbox using credentials
 * stored securely in server-side environment variables:
 *  - GMAIL_USER
 *  - GMAIL_APP_PASSWORD
 *  - CONTACT_RECEIVER_EMAIL (optional, defaults to GMAIL_USER)
 *
 * Never import this file in frontend code.
 */

import nodemailer from 'nodemailer';

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  recordId: string;
}

export interface EmailSendResult {
  configured: boolean;
  sent: boolean;
  error?: string;
}

/**
 * Escapes HTML special characters to prevent HTML injection in email clients.
 */
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isMailerConfigured(): boolean {
  return Boolean(
    process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()
  );
}

/**
 * Sends a notification email to Gmail when a visitor submits the contact form.
 */
export async function sendContactNotificationEmail(
  payload: ContactEmailPayload
): Promise<EmailSendResult> {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !gmailAppPassword || !receiverEmail) {
    return {
      configured: false,
      sent: false,
      error: 'Gmail credentials (GMAIL_USER and GMAIL_APP_PASSWORD) are not configured.',
    };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, '<br />');

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: [
        `New portfolio contact submission from ${payload.name} (${payload.email})`,
        `Subject: ${payload.subject}`,
        `MongoDB Record ID: ${payload.recordId}`,
        '',
        'Message:',
        payload.message,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b;">
          <h2 style="margin-bottom: 12px; color: #0f172a;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p><strong>MongoDB Record ID:</strong> ${escapeHtml(payload.recordId)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    return { configured: true, sent: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to send email via Gmail SMTP.';
    console.error('[Mailer] Failed to send Gmail notification:', message);
    return {
      configured: true,
      sent: false,
      error: 'Could not deliver email notification via Gmail SMTP.',
    };
  }
}
