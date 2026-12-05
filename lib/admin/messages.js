import { randomBytes } from 'node:crypto';
import { updateInbox, loadInbox } from './joins.js';

/**
 * The Inbox: what visitors send from the website's other forms (contact, patronage, reviews, board
 * applications, avenue sign-ups), kept ENCRYPTED in the repository like join requests. Server only.
 */
export const MESSAGES_FILE = 'data/private/messages.enc.json';
export const MESSAGE_STATUSES = ['new', 'done'];
const MAX_KEPT = 600;
const MAX_PER_HOUR = 30; // for the whole site, whoever sends them

/** Too many messages arrived recently, or the inbox is full of unanswered ones. */
export class MessagesBusyError extends Error {}

const clip = (v, max) => (typeof v === 'string' ? v.replace(/\r/g, '').replace(/[ \t ]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max) : '');

/** { form, fields: [[label, value], …] } as sent by the website, checked. Returns null when it isn't a real message. */
export function cleanMessage(body) {
  const form = clip(body?.form, 60).replace(/\n/g, ' ');
  if (!form || !Array.isArray(body?.fields) || !body.fields.length || body.fields.length > 12) return null;
  const fields = body.fields.map((f) => (Array.isArray(f) ? [clip(f[0], 60).replace(/\n/g, ' '), clip(f[1], 2000)] : null));
  if (fields.some((f) => !f || !f[0]) || !fields.some(([, v]) => v)) return null;
  return { form, fields };
}

export async function listMessages() {
  return (await loadInbox(MESSAGES_FILE)).list;
}

export async function addMessage(msg) {
  const entry = { id: `${Date.now().toString(36)}-${randomBytes(3).toString('hex')}`, at: new Date().toISOString(), status: 'new', ...msg };
  await updateInbox(MESSAGES_FILE, (list) => {
    const hourAgo = new Date(Date.now() - 3600000).toISOString();
    if (list.filter((r) => r.at > hourAgo).length >= MAX_PER_HOUR) throw new MessagesBusyError('too many in the last hour');
    let next = [entry, ...list];
    // When the inbox is full, the oldest answered messages make room. Unanswered ones are never dropped.
    if (next.length > MAX_KEPT) {
      const done = next.filter((r) => r.status === 'done').sort((a, b) => a.at.localeCompare(b.at));
      const drop = new Set(done.slice(0, next.length - MAX_KEPT).map((r) => r.id));
      next = next.filter((r) => !drop.has(r.id));
      if (next.length > MAX_KEPT) throw new MessagesBusyError('inbox full');
    }
    return next;
  }, `Website: new message (${msg.form})\n\nSaved from a website form (encrypted).`);
  return entry;
}

/** { id, status?, remove? } from the Admin Portal. */
export async function changeMessage({ id, status, remove }) {
  if (typeof id !== 'string') return null;
  if (status !== undefined && !MESSAGE_STATUSES.includes(status)) return null;
  return updateInbox(MESSAGES_FILE, (list) => (remove ? list.filter((r) => r.id !== id) : list.map((r) => (r.id !== id ? r : { ...r, ...(status ? { status } : {}) }))),
    'Admin page: update the inbox\n\nSaved from the website\'s admin page (encrypted).');
}
