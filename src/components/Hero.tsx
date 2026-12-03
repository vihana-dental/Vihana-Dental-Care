import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Star, ArrowUpRight, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, whatsAppBotHref } from '../data/clinicData';

// WebP re-encodes of the source portrait (public/images/Hero Image.png,
// 2338x1536), with JPEG siblings for browsers that don't decode WebP. Each
// crop is baked to its exact display ratio — desktop 1920x1080 (16:9),
// mobile 864x1536 (9:16) — rather than shipping the full frame and letting
// CSS crop it, so the file that downloads is exactly the pixels shown.
const heroPhotoDesktopWebp = '/images/hero-desktop.webp';
const heroPhotoDesktopJpg = '/images/hero-desktop.jpg';
const heroPhotoMobileWebp = '/images/hero-mobile.webp';
const heroPhotoMobileJpg = '/images/hero-mobile.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  setActiveTab: (tab: string) => void;
  /** Fires once the welcome copy has been revealed by scroll. */
  onRevealed?: () => void;
}

const whatsappBookingHref = whatsAppBotHref("Hi, I'd like to book a dental appointment at Vihana Dental Care.");

/** Motion for the two copy blocks — a soft settle from each side, no bounce. */
const REVEAL_TRANSITION = { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const };

/**
 * Layout v10 — scroll-revealed welcome, self-contained panels.
 *
 * v9 pinned the background photo across both panels with `position: sticky`
 * so it would hold still while the welcome copy slid in over it. That trick
 * depends on the sticky element's nearest transformed ancestor being the
 * viewport itself — but Hero is mounted inside App.tsx's page-transition
 * wrapper (`motion.div` with an `animate={{ y: 0 }}` on every tab switch),
 * and Framer Motion leaves that as a live `transform: translateY(0px)` on
 * the DOM node rather than clearing it back to `none`. A non-`none`
 * transform on any ancestor changes the containing block sticky positioning
 * resolves against, so the pin could release early or late depending on the
 * browser — which is what surfaced as the Hero photo/copy overlapping the
 * Services section below it.
 *
 * This version removes `position: sticky` entirely. Each panel now owns its
 * own background and its own height with nothing pinned across the
 * boundary, so there is no containing-block computation left to get wrong —
 * Services can only ever start exactly where this section's box ends,
 * which is guaranteed by normal block flow rather than by a sticky
 * calculation that happens to agree with it.
 *
 * The button from v9 is gone too. The reveal itself (an IntersectionObserver
 * that plays the welcome panel's entrance as it nears the viewport) is
 * unchanged — scrolling is now the only way to reach it, and it works the
 * same for a mouse, a keyboard, a screen reader, or a swipe.
 */
export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onRevealed }) => {
  const springTransition = { type: 'spring', stiffness: 100, damping: 20 };
  const prefersReducedMotion = useReducedMotion();

  // Live (or doctor-admin-overridden) rating/review count — same source as
  // TestimonialsView, so the two never disagree. Starts from the static
  // fallback and swaps in the live figure once it lands.
  const [rating, setRating] = useState<number>(CLINIC_INFO.rating);
  const [totalReviews, setTotalReviews] = useState<number>(CLINIC_INFO.totalReviews);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/google-reviews')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (typeof data.rating === 'number') setRating(data.rating);
        if (typeof data.totalReviews === 'number') setTotalReviews(data.totalReviews);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // Adopt the photo index.html already painted (#boot-hero) rather than
  // painting a second copy — see the comment on Panel 1 below. Decided once,
  // on first render, so React never renders its own <picture> alongside it.
  const photoPanelRef = useRef<HTMLDivElement>(null);
  const [adoptBootHero] = useState(
    () => typeof document !== 'undefined' && !!document.querySelector('#boot-hero picture')
  );
  // The HTML photo is left exactly where it is in the DOM (moving or
  // re-inserting it makes Chrome report a fresh LCP paint) and only lined up
  // with this panel, which is transparent while adopting. On unmount (another
  // tab/route) it is removed, so a later visit renders the React <picture>.
  useLayoutEffect(() => {
    if (!adoptBootHero) return;
    const boot = document.getElementById('boot-hero');
    const panel = photoPanelRef.current;
    if (!boot || !panel) return;
    // index.html already places it below the 97px header; this only corrects
    // it if the layout above the panel differs, and only writes when the
    // value actually changes.
    const align = () => {
      const r = panel.getBoundingClientRect();
      const top = `${Math.round(r.top + window.scrollY)}px`;
      const height = `${Math.round(r.height)}px`;
      if (boot.style.top !== top) boot.style.top = top;
      if (boot.style.height !== height) boot.style.height = height;
    };
    align();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(align) : null;
    ro?.observe(document.body);
    ro?.observe(panel);
    window.addEventListener('resize', align);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', align);
      boot.remove();
    };
  }, [adoptBootHero]);

  const welcomePanelRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);

  // The parent passes `onRevealed` as an inline arrow, so it is a new
  // function every App render. Held in a ref rather than as a dependency, so
  // the IntersectionObserver below is created once instead of being torn
  // down and re-observed on every unrelated state change in the page.
  const onRevealedRef = useRef(onRevealed);
  useEffect(() => { onRevealedRef.current = onRevealed; }, [onRevealed]);

  const markRevealed = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    onRevealedRef.current?.();
  }, []);

  /**
   * The welcome copy plays its entrance once the panel nears the viewport —
   * on an ordinary scroll, a nav-link jump, or a restored scroll position on
   * reload. `onFocusCapture` below covers a keyboard user tabbing forward
   * into the panel's first focusable control before the observer fires, so
   * focus never lands on something still invisible.
   */
  useEffect(() => {
    const panel = welcomePanelRef.current;
    if (!panel || typeof IntersectionObserver === 'undefined') {
      markRevealed();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          markRevealed();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, [markRevealed]);

  // Staggered fade-up for each block of the welcome panel. Flattened to a
  // pure fade when the patient has asked for reduced motion.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    transition: { ...REVEAL_TRANSITION, delay },
  });

  return (
    <section className="relative w-full">
      {/* ---------------- Panel 1 — the photograph ---------------- */}
      {/* Self-contained: exactly one viewport tall, its own image, nothing
          reaching into Panel 2. */}
      <div ref={photoPanelRef} className={`relative h-screen w-full overflow-hidden ${adoptBootHero ? '' : 'bg-slate-950'}`}>
        {/* On a first load of the home page, index.html has already painted
            this exact photo as #boot-hero (see the effect above); it shows
            through this transparent panel instead of React rendering a second
            copy. A second, later-painted copy became the page's LCP element
            and tied LCP to the whole JS bundle; reusing the HTML one keeps
            LCP at the moment the HTML photo painted. The React <picture> below only
            renders when there is nothing to adopt (e.g. arriving here from
            another route, where index.html removes #boot-hero).

            Two purpose-cropped images, swapped by viewport via <picture> —
            the desktop 16:9 frame and the mobile 9:16 portrait crop are
            baked as separate files (see the const block above), each with a
            WebP source and a JPEG fallback for browsers that can't decode
            WebP. Order matters: the browser picks the first <source> whose
            `media` matches and whose `type` it supports, so WebP is listed
            before JPEG within each breakpoint, and the plain <img> at the
            end (JPEG) is what renders if the browser ignores every
            <source>. */}
        {!adoptBootHero && <picture>
          <source media="(max-width: 1023px)" srcSet={heroPhotoMobileWebp} type="image/webp" />
          <source media="(max-width: 1023px)" srcSet={heroPhotoMobileJpg} type="image/jpeg" />
          <source media="(min-width: 1024px)" srcSet={heroPhotoDesktopWebp} type="image/webp" />
          <source media="(min-width: 1024px)" srcSet={heroPhotoDesktopJpg} type="image/jpeg" />
          {/* A plain <img> with a CSS-only settle: a JS-driven scale on the LCP
              element kept Chrome from treating it as painted until the
              animation framework had mounted. */}
          <img
            src={heroPhotoDesktopJpg}
            alt="Vihana Dental Care — a genuine, confident smile"
            width={1080}
            height={1920}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover hero-settle"
            referrerPolicy="no-referrer"
          />
        </picture>}
        {/* A short fade at the very bottom into Panel 2's navy, so the seam
            between the bright photo and the solid welcome background reads
            as a deliberate transition rather than a hard cut. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a1128] to-transparent pointer-events-none"
        />
      </div>

      {/* ---------------- Panel 2 — the welcome ---------------- */}
      {/* Editorial layout: the headline and its punchline read as one
          sentence pair side by side, then a single action row (copy on the
          left, booking + proof on the right). One set of CTAs serves every
          breakpoint — the columns simply stack below lg. */}
      <div
        id="hero-welcome"
        ref={welcomePanelRef}
        onFocusCapture={markRevealed}
        className="relative min-h-screen w-full flex items-center text-white overflow-hidden bg-[#0a1128]"
      >
        {/* Depth: two soft brand glows and a faint dot grid that fades out
            toward the edges. Decorative only. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-brand-accent/25 blur-[140px]" />
          <div className="absolute -bottom-48 right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-brand-500/15 blur-[140px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-10 lg:px-16 pt-32 lg:pt-32 pb-20 lg:pb-16">
          {/* Location tag */}
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-brand-300"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            <span className="hidden sm:inline">Vihana Dental Care · </span>Kalapatti, Coimbatore
          </motion.p>

          {/* Headline + punchline, side by side on desktop */}
          <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-14 items-end">
            <motion.h1 {...rise(0.08)} className="lg:col-span-7 font-extrabold tracking-tight">
              <span className="block text-[2rem] leading-[1.12] sm:text-5xl lg:text-[2.75rem] xl:text-[3.1rem] lg:leading-[1.08] text-white [text-wrap:balance]">
                The first thing anyone notices about you is your
              </span>
              <span className="relative mt-1 inline-block text-[5.5rem] leading-[0.95] sm:text-[8rem] lg:text-[8rem] xl:text-[9rem] pb-4">
                <span className="text-brand-500">
                  smile.
                </span>
                <svg
                  viewBox="0 0 300 40"
                  preserveAspectRatio="none"
                  className="absolute left-1 right-3 bottom-0 h-4 sm:h-5 text-white/90"
                  aria-hidden="true"
                >
                  {/* Drawn on arrival — the last beat of the reveal. */}
                  <motion.path
                    d="M 5 22 Q 90 4, 150 18 T 295 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={revealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: [0.4, 0, 0.2, 1] }}
                  />
                </svg>
              </span>
            </motion.h1>

            {/* The punchline sits beside the headline as a pull-quote, so the
                two read together as one setup and payoff. */}
            <motion.figure {...rise(0.22)} className="lg:col-span-5 lg:mb-8">
              <div className="relative border-l-2 border-brand-500 pl-6 sm:pl-8">
                <blockquote className="font-serif italic text-[1.35rem] sm:text-3xl lg:text-[2.1rem] leading-snug text-white/90">
                  Even a missing eyebrow only gets noticed second to that.
                </blockquote>
              </div>
            </motion.figure>
          </div>

          {/* Divider */}
          <motion.div
            {...rise(0.3)}
            aria-hidden="true"
            className="mt-10 lg:mt-10 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent"
          />

          {/* Action row — copy left, booking + proof right */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div {...rise(0.36)} className="lg:col-span-6">
              {/* Keyword line for search: what the clinic is and where. */}
              <p className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                Dentist in Kalapatti, Coimbatore: implants, Invisalign, braces and root canals.
              </p>
              <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed max-w-xl">
                From Invisalign and laser root canals to routine checkups for the whole family, treatment is done gently at our clinic on Post Office Street, Kalapatti.
              </p>
            </motion.div>

            <motion.div {...rise(0.44)} className="lg:col-span-6 flex flex-col gap-6 lg:items-end">
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <motion.button
                  onClick={onOpenBooking}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springTransition}
                  className="group bg-white hover:bg-slate-100 text-slate-900 font-bold pl-6 pr-2 py-2 rounded-full shadow-[0_10px_40px_-10px_rgba(0,139,230,0.55)] flex items-center justify-center gap-3 text-base transition-colors"
                  id="hero-book-now-button"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment Online</span>
                  <span className="w-9 h-9 rounded-full bg-brand-600 flex items-center justify-center shrink-0 transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="w-[18px] h-[18px] text-white" />
                  </span>
                </motion.button>

                <motion.a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springTransition}
                  className="bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md border border-white/20 text-white font-semibold px-6 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm transition-colors"
                  id="hero-whatsapp-bot-button"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Book on WhatsApp</span>
                </motion.a>
              </div>

              {/* Social proof */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] sm:text-sm whitespace-nowrap">
                <div className="flex items-center gap-2.5">
                  <div className="flex" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-extrabold text-white">{rating.toFixed(1)}</span>
                  <span className="text-white/50">Google rating</span>
                </div>
                <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/15" />
                <div>
                  <span className="font-extrabold text-white">{totalReviews}+</span>{' '}
                  <span className="text-white/50">patient reviews</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
