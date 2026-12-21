/**
 * Click tracking on the site's existing Google tag (gtag.js, see index.html).
 * One delegated listener reads links as they are clicked — it never edits
 * them — and queues an event for each of:
 *
 *   phone_click     any tel: link
 *   whatsapp_click  any wa.me link (the number is read from the link, never set here)
 *   form_submit     the contact form (fired from InquirySection)
 *   generate_lead   fired alongside phone/WhatsApp clicks (GA4's standard lead event;
 *                   mark it as a key event in GA4 Admin > Events)
 *
 * Google Ads conversions (queued on click, before the browser follows the link):
 *   Phone click      every tel: link
 *   WhatsApp click   every wa.me / api.whatsapp.com link
 *   Book appointment WhatsApp links whose text mentions book/appointment (unchanged)
 *
 * gtag is a queueing stub until the library loads, so calling it early is safe.
 * If the tag is missing or blocked, tracking quietly does nothing.
 */

type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;

const ADS_PHONE_CLICK = 'AW-11335208700/WUWQCJL0n88dEPydhp0q';
const ADS_WHATSAPP_CLICK = 'AW-11335208700/YbkpCI_0n88dEPydhp0q';
const ADS_BOOK_APPOINTMENT = 'AW-11335208700/lx5jCP7A4-IcEPydhp0q';

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag === 'function') gtag('event', name, params);
  } catch {
    /* never let analytics break a click */
  }
}

function trackAdsConversion(sendTo: string): void {
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag === 'function') gtag('event', 'conversion', { send_to: sendTo });
  } catch {
    /* never let analytics break a click */
  }
}

export function initClickTracking(): void {
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (/^tel:/i.test(href)) {
        trackEvent('phone_click', { link_url: href, link_text: (link.textContent || '').trim().slice(0, 80), page_path: location.pathname });
        trackAdsConversion(ADS_PHONE_CLICK);
        trackEvent('generate_lead', { method: 'phone', page_path: location.pathname });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        trackEvent('whatsapp_click', { link_url: href, link_text: (link.textContent || '').trim().slice(0, 80), page_path: location.pathname });
        trackAdsConversion(ADS_WHATSAPP_CLICK);
        trackEvent('generate_lead', { method: 'whatsapp', page_path: location.pathname });
        // Existing "Book appointment" conversion, kept as it was.
        const label = `${link.textContent || ''} ${link.getAttribute('aria-label') || ''}`;
        if (/book|appointment/i.test(label)) {
          trackAdsConversion(ADS_BOOK_APPOINTMENT);
        }
      }
    },
    true
  );
}
