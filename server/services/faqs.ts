/**
 * Doctor-editable FAQ entries — shown on the Services page's "Common
 * Patient Questions" section and mirrored into that page's FAQPage
 * JSON-LD structured data (see src/components/ServicesView.tsx, which
 * injects the JSON-LD client-side from this same live data instead of the
 * static block that used to live in index.html, so the two can never
 * drift apart again).
 *
 * Same Supabase-backed-with-in-memory-fallback pattern as blog.ts /
 * services.ts. Seeded once from the site's original hardcoded FAQ copy.
 */

import { FAQ } from '../../src/types';
import { resolveOrder } from './displayOrder';

const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}

function supabaseHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

export type FAQInput = Omit<FAQ, 'id'>;

function rowToFAQ(row: any): FAQ {
  return { id: row.id, question: row.question, answer: row.answer, order: row.display_order };
}

function faqToRow(input: FAQInput) {
  return { question: input.question, answer: input.answer, display_order: input.order, updated_at: new Date().toISOString() };
}

// The site's original hardcoded FAQ copy — used as both the in-memory
// fallback and the one-time Supabase seed.
const STATIC_FAQS: FAQInput[] = [
  {
    order: 1,
    question: 'Do you offer painless root canals in Kalapatti?',
    answer: 'Yes. Root canal treatment at Vihana Dental Care is done under local anaesthesia, with a dental microscope and laser sterilisation, so you should not feel pain during the procedure. Mild soreness can follow for a few days, and your dentist will explain what to expect for your tooth.'
  },
  {
    order: 2,
    question: 'What is the cost of dental implants in Coimbatore?',
    answer: 'The cost of computer-guided dental implants at Vihana Dental Care ranges from ₹18,000 to ₹45,000 per implant, using premium titanium posts. Long-term warranty on implants can go up to 15 years for younger patients; for older patients it depends on overall health.'
  },
  {
    order: 3,
    question: 'How long does an Invisalign treatment take?',
    answer: 'Invisalign clear aligner treatments typically take between 6 to 18 months depending on case complexity. We use 3D iTero scanners to provide exact timelines during your first consultation.'
  },
  {
    order: 4,
    question: 'Is teeth whitening safe for enamel?',
    answer: 'Yes. Professional laser whitening is considered safe for enamel when done in the clinic. It lifts deep stains, and some patients feel mild, temporary sensitivity afterwards.'
  },
  {
    order: 5,
    question: 'Why do I need X-rays?',
    answer: "Digital X-rays let us see what a visual exam alone can't — cavities forming between teeth, bone loss around the roots, or early-stage infections. Catching these early usually means simpler, less invasive treatment than waiting until they cause pain."
  }
];

let mockFAQs: FAQ[] = STATIC_FAQS.map((f, i) => ({ id: `static-faq-${i + 1}`, ...f }));

// Only latches permanently true once seeding is CONFIRMED unnecessary or
// complete — see gallery.ts's ensureSeeded for the full rationale (a
// transient failure like the table not existing yet must not permanently
// give up on seeding for the life of the process).
let seedAttempted = false;
async function ensureSeeded(): Promise<void> {
  if (seedAttempted || !isSupabaseConfigured()) return;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/faqs?select=id&limit=1`, { headers: supabaseHeaders() });
    if (!res.ok) return;
    const rows: any[] = await res.json();
    if (rows.length > 0) { seedAttempted = true; return; }
    const insertRes = await fetch(`${SUPABASE_URL}/rest/v1/faqs`, {
      method: 'POST',
      headers: supabaseHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify(STATIC_FAQS.map(faqToRow))
    });
    if (insertRes.ok) seedAttempted = true;
  } catch (error: any) {
    console.error('Supabase faqs seed failed (will retry on next request):', error?.message || error);
  }
}

export async function listFAQs(): Promise<FAQ[]> {
  if (!isSupabaseConfigured()) return [...mockFAQs].sort((a, b) => a.order - b.order);

  await ensureSeeded();
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/faqs?select=*&order=display_order.asc`, { headers: supabaseHeaders() });
    if (!res.ok) throw new Error(`Supabase faqs read failed: ${res.status} ${await res.text()}`);
    const rows: any[] = await res.json();
    return rows.map(rowToFAQ);
  } catch (error: any) {
    console.error('Supabase listFAQs failed (falling back to static FAQ copy):', error?.message || error);
    return [...mockFAQs].sort((a, b) => a.order - b.order);
  }
}

export interface FAQWriteResult {
  success: boolean;
  faq?: FAQ;
  error?: string;
}

export async function createFAQ(input: FAQInput): Promise<FAQWriteResult> {
  if (!isSupabaseConfigured()) {
    const faq: FAQ = { id: `faq-${Date.now()}`, ...input };
    mockFAQs.push(faq);
    return { success: true, faq };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/faqs`, {
      method: 'POST',
      headers: supabaseHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify(faqToRow(input))
    });
    if (!res.ok) throw new Error(`Supabase FAQ insert failed: ${res.status} ${await res.text()}`);
    const rows: any[] = await res.json();
    return { success: true, faq: rowToFAQ(rows[0]) };
  } catch (error: any) {
    console.error('Supabase createFAQ failed:', error?.message || error);
    return { success: false, error: error?.message || 'Unknown Supabase error' };
  }
}

export async function updateFAQ(id: string, input: FAQInput): Promise<FAQWriteResult> {
  if (!isSupabaseConfigured()) {
    const idx = mockFAQs.findIndex((f) => f.id === id);
    if (idx === -1) return { success: false, error: 'FAQ not found.' };
    mockFAQs[idx] = { id, ...input };
    return { success: true, faq: mockFAQs[idx] };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/faqs?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: supabaseHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify(faqToRow(input))
    });
    if (!res.ok) throw new Error(`Supabase FAQ update failed: ${res.status} ${await res.text()}`);
    const rows: any[] = await res.json();
    if (rows.length === 0) return { success: false, error: 'FAQ not found.' };
    return { success: true, faq: rowToFAQ(rows[0]) };
  } catch (error: any) {
    console.error('Supabase updateFAQ failed:', error?.message || error);
    return { success: false, error: error?.message || 'Unknown Supabase error' };
  }
}

/**
 * Renumbers display_order 1..n to match `requestedIds`. Patches one row at a
 * time (and only those whose number actually changes) rather than upserting
 * the lot: an upsert would quietly re-create an FAQ deleted in another tab
 * between the admin loading the list and dragging.
 */
export async function reorderFAQs(requestedIds: string[]): Promise<{ success: boolean; error?: string }> {
  const current = await listFAQs();
  const ids = resolveOrder(requestedIds, current.map((f) => f.id));
  const changed = ids
    .map((id, index) => ({ id, order: index + 1 }))
    .filter(({ id, order }) => current.find((f) => f.id === id)?.order !== order);

  if (!isSupabaseConfigured()) {
    for (const { id, order } of changed) {
      const faq = mockFAQs.find((f) => f.id === id);
      if (faq) faq.order = order;
    }
    return { success: true };
  }

  try {
    const responses = await Promise.all(
      changed.map(({ id, order }) =>
        fetch(`${SUPABASE_URL}/rest/v1/faqs?id=eq.${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: supabaseHeaders({ Prefer: 'return=minimal' }),
          body: JSON.stringify({ display_order: order, updated_at: new Date().toISOString() })
        })
      )
    );
    const failed = responses.find((r) => !r.ok);
    if (failed) throw new Error(`Supabase FAQ reorder failed: ${failed.status} ${await failed.text()}`);
    return { success: true };
  } catch (error: any) {
    console.error('Supabase reorderFAQs failed:', error?.message || error);
    return { success: false, error: error?.message || 'Unknown Supabase error' };
  }
}

export async function deleteFAQ(id: string): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    const idx = mockFAQs.findIndex((f) => f.id === id);
    if (idx === -1) return { success: false, error: 'FAQ not found.' };
    mockFAQs.splice(idx, 1);
    return { success: true };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/faqs?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: supabaseHeaders({ Prefer: 'return=minimal' })
    });
    if (!res.ok) throw new Error(`Supabase FAQ delete failed: ${res.status} ${await res.text()}`);
    return { success: true };
  } catch (error: any) {
    console.error('Supabase deleteFAQ failed:', error?.message || error);
    return { success: false, error: error?.message || 'Unknown Supabase error' };
  }
}
