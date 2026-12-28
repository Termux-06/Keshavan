import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { buildMailtoHref, buildWhatsAppHref } from '../utils/assistantMatcher';

const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(80),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  subject: z.string().trim().min(3, 'Please enter a short subject.').max(120),
  message: z.string().trim().min(12, 'Please write a message of at least 12 characters.').max(2000),
  website: z.string().max(200).optional(), // honeypot spam trap
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

interface SubmissionState {
  kind: 'idle' | 'whatsapp' | 'error';
  message: string;
  whatsappHref?: string;
  mailtoHref?: string;
  plainSummary?: string;
}

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmissionState>({ kind: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
  });

  const handleCopySummary = async () => {
    if (!status.plainSummary) return;
    try {
      await navigator.clipboard.writeText(status.plainSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    setCopied(false);
    setStatus({ kind: 'idle', message: '' });

    // Reject honeypot spam without opening WhatsApp or saving
    if (values.website && values.website.trim().length > 0) {
      setStatus({
        kind: 'error',
        message: 'Submission could not be processed. Please try again.',
      });
      setSubmitting(false);
      return;
    }

    const whatsappHref = buildWhatsAppHref(
      values.name,
      values.email,
      values.subject,
      values.message,
    );
    const fallbackMailto = buildMailtoHref(
      values.subject,
      `From: ${values.name} (${values.email})\n\n${values.message}`,
    );
    const plainSummary = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject}`,
      '',
      values.message,
    ].join('\n');

    // Best-effort save to server inbox without blocking WhatsApp handoff
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      // Offline / static host: WhatsApp handoff still works directly
    }

    setStatus({
      kind: 'whatsapp',
      message: `Your message is ready to send directly to ${PROFILE.name} on WhatsApp (${PROFILE.whatsappDisplay}). Tap below to open WhatsApp with everything pre-filled.`,
      whatsappHref,
      mailtoHref: fallbackMailto,
      plainSummary,
    });
    reset();
    setSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-[#171923]/[0.06] dark:border-white/[0.06] ambient-mesh overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
              Have an Idea? Let&apos;s Build Something Great.
            </h2>
            <p className="mt-4 text-base text-[#5B6478] dark:text-[#9BA4BA] leading-[1.7]">
              Open to collaboration, engineering discussions, software prototypes, and learning
              opportunities. Message me directly on WhatsApp or by email using the form alongside.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/45"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">WhatsApp</p>
                  <p className="text-sm font-medium text-[#171923] dark:text-[#EEF0F6] truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {PROFILE.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-4 rounded-2xl glass-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5577FF]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5577FF]/12 text-[#5577FF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">Email</p>
                  <p className="text-sm font-medium text-[#171923] dark:text-[#EEF0F6] truncate group-hover:text-[#5577FF] transition-colors">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5577FF]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#171923]/[0.06] dark:bg-white/[0.1] text-[#171923] dark:text-[#EEF0F6]">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">GitHub</p>
                  <p className="text-sm font-medium text-[#171923] dark:text-[#EEF0F6] truncate group-hover:text-[#5577FF] transition-colors">
                    github.com/{PROFILE.githubUsername}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5577FF]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9B72F2]/12 text-[#9B72F2]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">LinkedIn</p>
                  <p className="text-sm font-medium text-[#171923] dark:text-[#EEF0F6] truncate group-hover:text-[#5577FF] transition-colors">
                    linkedin.com/in/keshavan-s-7044b62ba
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 pt-2 px-1 text-sm text-[#5B6478] dark:text-[#9BA4BA]">
                <MapPin className="h-4 w-4 text-[#5577FF] shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-3xl glass-panel p-6 sm:p-8 space-y-5"
            >
              {/* Hidden honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#171923] dark:text-[#EEF0F6] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    {...register('name')}
                    className="w-full rounded-xl bg-white/85 dark:bg-[#0E121D] border border-[#171923]/10 dark:border-white/12 px-4 py-3 text-sm text-[#171923] dark:text-[#EEF0F6] placeholder:text-[#5B6478]/65 focus:outline-none focus:border-[#5577FF]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#171923] dark:text-[#EEF0F6] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register('email')}
                    className="w-full rounded-xl bg-white/85 dark:bg-[#0E121D] border border-[#171923]/10 dark:border-white/12 px-4 py-3 text-sm text-[#171923] dark:text-[#EEF0F6] placeholder:text-[#5B6478]/65 focus:outline-none focus:border-[#5577FF]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#171923] dark:text-[#EEF0F6] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project collaboration, internship, or question"
                  {...register('subject')}
                  className="w-full rounded-xl bg-white/85 dark:bg-[#0E121D] border border-[#171923]/10 dark:border-white/12 px-4 py-3 text-sm text-[#171923] dark:text-[#EEF0F6] placeholder:text-[#5B6478]/65 focus:outline-none focus:border-[#5577FF]"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#171923] dark:text-[#EEF0F6] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share a quick overview of what you'd like to discuss..."
                  {...register('message')}
                  className="w-full resize-y rounded-xl bg-white/85 dark:bg-[#0E121D] border border-[#171923]/10 dark:border-white/12 px-4 py-3 text-sm text-[#171923] dark:text-[#EEF0F6] placeholder:text-[#5B6478]/65 focus:outline-none focus:border-[#5577FF]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Direct WhatsApp handoff feedback */}
              {status.kind !== 'idle' && (
                <div
                  role={status.kind === 'error' ? 'alert' : 'status'}
                  className={`rounded-2xl p-4 text-sm flex items-start gap-3 border ${
                    status.kind === 'error'
                      ? 'bg-rose-50/90 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/50 text-rose-900 dark:text-rose-200'
                      : 'bg-emerald-50/85 dark:bg-emerald-950/30 border-emerald-500/25 text-[#171923] dark:text-[#EEF0F6]'
                  }`}
                >
                  {status.kind === 'error' ? (
                    <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                  )}
                  <div className="space-y-3 min-w-0 flex-1">
                    <p className="leading-relaxed">{status.message}</p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {status.whatsappHref && (
                        <a
                          href={status.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Open WhatsApp &amp; Send Now
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {status.plainSummary && (
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#171923]/12 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-[#171923] dark:text-[#EEF0F6] hover:border-emerald-500/45 transition-colors"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy message
                            </>
                          )}
                        </button>
                      )}
                      {status.mailtoHref && (
                        <a
                          href={status.mailtoHref}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5577FF] dark:text-[#8CA4FF] hover:underline"
                        >
                          Send by email instead
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                  Messages open directly in WhatsApp ({PROFILE.whatsappDisplay}).
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition-colors disabled:opacity-55"
                >
                  <MessageCircle className="h-4 w-4" />
                  {submitting ? 'Preparing...' : 'Send via WhatsApp'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
