import { isAdmin, sameOrigin, json } from '../../../../lib/admin/auth';
import { githubConfigured, GitHubError } from '../../../../lib/admin/github';
import { financeReady, LockedError } from '../../../../lib/admin/finance';
import { listMessages, changeMessage } from '../../../../lib/admin/messages';

/**
 * The Inbox (every website form but Join). GET: the messages, newest first. POST { id, status?, remove? }: changes one
 * message and returns the list. Changes are saved at once (new messages can arrive at any time).
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const failed = (e) => {
  if (e instanceof LockedError) return json({ error: e.message, locked: true }, 423);
  if (e instanceof GitHubError) return json({ error: `Could not reach GitHub: ${e.status === 401 ? 'the GitHub key is wrong or has expired' : e.message}.` }, 502);
  console.error('admin messages', e);
  return json({ error: 'Something went wrong. Please try again.' }, 500);
};

export async function GET(request) {
  if (!isAdmin(request)) return json({ error: 'Please sign in again.' }, 401);
  if (!githubConfigured() || !financeReady()) return json({ messages: [], ready: false });
  try {
    return json({ messages: await listMessages(), ready: true });
  } catch (e) {
    return failed(e);
  }
}

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
  if (!isAdmin(request)) return json({ error: 'Please sign in again.' }, 401);
  if (!githubConfigured()) return json({ error: 'Saving is not switched on yet: GITHUB_TOKEN is not set in Vercel.' }, 503);
  const body = await request.json().catch(() => null);
  try {
    const list = body && await changeMessage(body);
    if (!list) return json({ error: 'That change was not understood.' }, 400);
    return json({ messages: list });
  } catch (e) {
    return failed(e);
  }
}
