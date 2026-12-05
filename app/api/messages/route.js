import { json, sameOrigin, clientIp } from '../../../lib/admin/auth';
import { githubConfigured } from '../../../lib/admin/github';
import { financeReady } from '../../../lib/admin/finance';
import { cleanMessage, addMessage, MessagesBusyError } from '../../../lib/admin/messages';

/**
 * Every website form except Join (contact, patronage, reviews, board applications, avenue sign-ups).
 * Saved (encrypted) for the Admin Portal's Inbox. If saving is off or fails, the form sends it the usual way.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// A few messages per visitor per hour, so the inbox can't be flooded.
const recent = new Map();
const LIMIT = 6;
const WINDOW_MS = 60 * 60 * 1000;
function limited(ip) {
  const now = Date.now();
  const list = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.size > 5000) recent.clear();
  recent.set(ip, list);
  if (list.length >= LIMIT) return true;
  list.push(now);
  return false;
}

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
  if (!githubConfigured() || !financeReady()) return json({ saved: false, reason: 'off' }, 503);
  const body = await request.json().catch(() => null);
  const msg = body && cleanMessage(body);
  if (!msg) return json({ error: 'The message was not understood.' }, 400);
  if (limited(clientIp(request))) return json({ error: 'Too many messages from here. Please try again later.' }, 429);
  try {
    await addMessage(msg);
    return json({ saved: true });
  } catch (e) {
    if (e instanceof MessagesBusyError) return json({ saved: false, reason: 'busy' }, 503);
    console.error('website message', e?.message);
    return json({ saved: false }, 502);
  }
}
