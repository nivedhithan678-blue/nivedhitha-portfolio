/**
 * Contact Section Component
 *
 * Provides a validated contact form that sends a POST request to /api/contact
 * and persists the submission inside MongoDB. Never fakes a successful submit.
 */

import { useState, type FormEvent } from 'react';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FolderGit2,
  ExternalLink,
} from 'lucide-react';
import { portfolioConfig, getSafeExternalUrl } from '../config/portfolioConfig';
import { submitContactForm } from '../services/api';
import type { ContactFormData } from '../types/portfolio';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    recordId?: string;
    emailSent?: boolean;
  } | null>(null);

  const validateClient = (values: ContactFormData) => {
    const errors: Partial<Record<keyof ContactFormData, string>> = {};
    if (values.name.trim().length < 2) {
      errors.name = 'Please enter at least 2 characters for your name.';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      errors.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    return errors;
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    setSuccessInfo(null);

    const clientErrors = validateClient(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      if (!response.success) {
        if (response.fieldErrors) {
          setFieldErrors(response.fieldErrors);
        }
        setServerError(
          response.error || 'Could not send your message. Please try again.'
        );
        return;
      }

      setSuccessInfo({
        message:
          response.message || 'Thank you! Your message has been saved successfully.',
        recordId: response.data?.id,
        emailSent: response.emailSent,
      });
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setServerError(
        'Network error while contacting the server. Make sure the Express backend is running.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const githubHref = getSafeExternalUrl(portfolioConfig.socialLinks.github);
  const linkedinHref = getSafeExternalUrl(portfolioConfig.socialLinks.linkedin);

  return (
    <section id="contact" className="bg-[#070D19] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-teal-300">05. Contact</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Let&apos;s connect and collaborate.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Details & Social Profiles */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0D1628] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                {portfolioConfig.fullName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Second-year B.E. Artificial Intelligence &amp; Machine Learning student.
                Feel free to reach out for collaborative learning, hackathons, or
                internship opportunities.
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${portfolioConfig.contactEmail}`}
                      className="break-all font-medium text-slate-100 transition-colors hover:text-teal-300"
                    >
                      {portfolioConfig.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="font-medium text-slate-100">{portfolioConfig.location}</p>
                  </div>
                </div>
              </div>

              {(githubHref || linkedinHref) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                  {githubHref && (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {linkedinHref && (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: MongoDB + Nodemailer Contact Form */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0D1628] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Internship inquiry or project collaboration"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here (at least 10 characters)..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.message}</p>
                )}
              </div>

              {/* Honest Error Feedback */}
              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-100"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                    aria-hidden="true"
                  />
                  <p>{serverError}</p>
                </div>
              )}

              {/* Real Database Confirmation Feedback */}
              {successInfo && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-teal-400/40 bg-teal-400/10 p-4 text-sm text-teal-100"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-white">{successInfo.message}</p>
                    {successInfo.recordId && (
                      <p className="mt-1 font-mono text-xs text-teal-200/80">
                        Reference ID: {successInfo.recordId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform duration-150 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
