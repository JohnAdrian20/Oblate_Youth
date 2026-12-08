import { ContactSubmission } from '../types';

/**
 * Temporary recipient email for Join / Contact form submissions.
 * Replace with the official OMI Youth / Provincial email (e.g. omi.jafprovince@gmail.com)
 * once testing is complete and approved.
 */
export const CONTACT_RECIPIENT_EMAIL =
  (import.meta.env.VITE_CONTACT_RECIPIENT_EMAIL as string | undefined)?.trim() ||
  'adrilux0720@gmail.com';

export interface SubmitContactResult {
  ok: boolean;
  needsActivation?: boolean;
  errorMessage?: string;
}

const INTEREST_LABELS: Record<string, string> = {
  joyfulGivers: 'Joyful Givers Field Outreach',
  leadership: 'Youth Leadership & Life Skills (Ariyalai)',
  prayer: 'Spiritual Retreats & Eucharistic Adoration',
  media: 'Oblate Youth Media & Digital Ministry',
  choir: 'Liturgy, Music & Choir',
  counseling: 'Personal Spiritual Direction & Counseling',
};

export function buildMailtoFallbackUrl(data: ContactSubmission): string {
  const interestLabel = INTEREST_LABELS[data.interest] || data.interest;
  const subject = `Oblate Youth Application – ${data.fullName}`;
  const body = [
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Age: ${data.age}`,
    `Parish / Hometown: ${data.parish}`,
    `Area of Interest: ${interestLabel}`,
    '',
    'Message / Prayer Request:',
    data.message,
  ].join('\n');

  return `mailto:${CONTACT_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitContactApplication(
  data: ContactSubmission
): Promise<SubmitContactResult> {
  const interestLabel = INTEREST_LABELS[data.interest] || data.interest;

  // 1. Notify local backend endpoint (/api/contact) when available (records submission on server)
  try {
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        interestLabel,
        recipient: CONTACT_RECIPIENT_EMAIL,
      }),
    });
  } catch {
    // Static hosting won't have /api/contact; email delivery proceeds below.
  }

  // 2. Deliver directly to the configured recipient inbox via FormSubmit AJAX API
  const response = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_RECIPIENT_EMAIL)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Oblate Youth Application – ${data.fullName}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: data.email,
        Full_Name: data.fullName,
        Email: data.email,
        Phone_WhatsApp: data.phone,
        Age: data.age,
        Parish_Hometown: data.parish,
        Area_of_Interest: interestLabel,
        Message: data.message,
      }),
    }
  );

  const result = (await response.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };

  const isSuccess = result.success === true || result.success === 'true';
  if (response.ok && isSuccess) {
    return { ok: true };
  }

  const msg = result.message || '';
  if (/activat/i.test(msg)) {
    return {
      ok: true,
      needsActivation: true,
      errorMessage: msg,
    };
  }

  return {
    ok: false,
    errorMessage: msg || 'Unable to send your message right now.',
  };
}
