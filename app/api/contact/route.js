import { validateEnquiry } from '@/lib/validation';

export const runtime = 'nodejs';

/*
 * Basic per-address rate limit held in memory. On serverless or multi-instance
 * hosting, replace it with a shared store (for example Redis) or your host's firewall.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MIN_FILL_MS = 3000;
const MAX_BODY_CHARS = 10000;
const attempts = new Map();

function isRateLimited(key) {
  const now = Date.now();
  if (attempts.size > 5000) attempts.clear();
  const recent = (attempts.get(key) || []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

const reply = (status, body) => Response.json(body, { status });

/** INTEGRATION POINT: swap in your CRM, mail service or database here. */
async function deliver(enquiry) {
  const { CONTACT_WEBHOOK_URL, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  let request;

  if (CONTACT_WEBHOOK_URL) {
    request = [CONTACT_WEBHOOK_URL, { headers: {}, body: enquiry }];
  } else if (RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
    request = [
      'https://api.resend.com/emails',
      {
        headers: { Authorization: `Bearer ${RESEND_API_KEY}` },
        body: {
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: enquiry.email,
          subject: `Website enquiry: ${enquiry.service}`,
          text: [
            `Name: ${enquiry.fullName}`,
            `Email: ${enquiry.email}`,
            `Phone: ${enquiry.phone}`,
            `Company: ${enquiry.company || 'Not provided'}`,
            `Service: ${enquiry.service}`,
            '',
            enquiry.message,
          ].join('\n'),
        },
      },
    ];
  } else {
    return 'not-configured';
  }

  const [url, { headers, body }] = request;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Delivery failed with status ${response.status}`);
  return 'sent';
}

export async function POST(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return reply(415, { message: 'Send the enquiry as JSON.' });
  }

  const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(address)) {
    return reply(429, { message: 'Too many attempts. Wait a few minutes, then try again.' });
  }

  let payload;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return reply(413, { message: 'The enquiry is too long.' });
    payload = JSON.parse(raw);
  } catch {
    return reply(400, { message: 'The enquiry could not be read. Refresh the page and try again.' });
  }
  if (!payload || typeof payload !== 'object') {
    return reply(400, { message: 'The enquiry could not be read. Refresh the page and try again.' });
  }

  // Spam checks: a hidden field people never see, and an implausibly fast submission.
  if (payload.website) return reply(400, { message: 'The enquiry could not be accepted.' });
  if (!Number.isFinite(payload.elapsedMs) || payload.elapsedMs < MIN_FILL_MS) {
    return reply(400, { message: 'That was very quick. Check your details and submit again.' });
  }

  const { values, errors, isValid } = validateEnquiry(payload);
  if (!isValid) return reply(422, { message: 'Check the highlighted fields.', errors });

  try {
    const result = await deliver({ ...values, receivedAt: new Date().toISOString() });
    if (result === 'not-configured') {
      return reply(503, {
        message: 'Online enquiries are not connected yet, so your message was not sent. Please contact us by phone or email.',
      });
    }
    return reply(200, { message: 'Thank you. Your enquiry has been sent and our team will be in touch.' });
  } catch (error) {
    console.error('[contact]', error.message);
    return reply(502, {
      message: 'Your message was not sent. Please try again, or contact us by phone or email.',
    });
  }
}
