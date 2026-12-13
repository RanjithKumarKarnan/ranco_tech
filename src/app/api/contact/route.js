import { sendEnquiry } from '../../../lib/mailer';
import { isRateLimited } from '../../../lib/rateLimit';

export const runtime = 'nodejs';

// field: [maximum length, required]
const FIELDS = {
  name: [100, true],
  email: [200, true],
  mobile: [40, true],
  service: [100, true],
  budget: [50, false],
  message: [5000, false],
};

const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+$/;

const reply = (status, error) => Response.json(error ? { success: false, error } : { success: true }, { status });

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) return reply(429, 'Too many requests. Please try again later.');

  // Requiring JSON means other websites cannot post here without a CORS preflight, which is not allowed
  if (!request.headers.get('content-type')?.includes('application/json')) return reply(415, 'Send JSON');

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return reply(400, 'Invalid request');

  const enquiry = {};
  for (const [field, [max, required]] of Object.entries(FIELDS)) {
    const value = body[field] ?? '';
    if (typeof value !== 'string' || value.length > max) return reply(400, `Invalid ${field}`);
    // Only the message may span several lines
    enquiry[field] = (field === 'message' ? value : value.replace(/[\r\n]+/g, ' ')).trim();
    if (required && !enquiry[field]) return reply(400, `Missing ${field}`);
  }
  if (!EMAIL_PATTERN.test(enquiry.email)) return reply(400, 'Invalid email');

  try {
    await sendEnquiry(enquiry);
  } catch (error) {
    console.error('Could not send enquiry email:', error.message);
    return reply(502, 'Could not send your message');
  }
  return reply(200);
}
