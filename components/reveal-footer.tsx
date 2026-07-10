"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";

/*
 * Reveal Footer — a position: fixed, full-viewport footer pinned to the bottom
 * of the screen on a low z-index, hidden behind the opaque page content. A
 * one-viewport spacer after the content supplies the scroll distance, so
 * scrolling to the end slides the content up and uncovers the footer beneath.
 * A single scrubbed timeline maps that uncover to a bottom-to-top entrance:
 * background parallax, then the glass card, the wordmark building glyph by
 * glyph, the social row, the nav filing left→right, a hairline wiping in, the
 * meta row, and finally the CTA. The reveal is pure scroll + z-order; only
 * transforms/opacity animate.
 */

type SocialPlatform = "x" | "facebook" | "instagram" | "youtube" | "linkedin" | "imdb";

// Brand marks, 24×24, currentColor fill.
const SOCIAL_PATHS: Record<SocialPlatform, string> = {
  x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  imdb: "M22.3781 0H1.6218C.7411.0583.0587.7437.0018 1.5953l-.001 20.783c.0585.8761.7125 1.543 1.5559 1.6191A.337.337 0 0 0 1.6016 24h20.7971a.4579.4579 0 0 0 .0437-.002c.8727-.0768 1.5568-.8271 1.5568-1.7085V1.7098c0-.8914-.696-1.6416-1.584-1.7078A.3294.3294 0 0 0 22.3781 0zm0 .496a1.2144 1.2144 0 0 1 1.1252 1.2139v20.5797c0 .6377-.4875 1.1602-1.1045 1.2145H1.6016c-.5967-.0543-1.0645-.5297-1.1053-1.1258V1.6284C.5371 1.0185 1.0184.5364 1.6217.496h20.7564zM4.7954 8.2603v7.3636H2.8899V8.2603h1.9055zm6.5367 0v7.3636H9.6707v-4.9704l-.6711 4.9704H7.813l-.6986-4.8618-.0066 4.8618h-1.668V8.2603h2.468c.0748.4476.1492.9694.2307 1.5734l.2712 1.8713.4407-3.4447h2.4817zm2.9772 1.3289c.0742.0404.122.108.1417.2034.0279.0953.0345.3118.0345.6442v2.8548c0 .4881-.0345.7867-.0955.8954-.0609.1152-.2304.1695-.5018.1695V9.5211c.204 0 .3457.0205.4211.0681zm-.0211 6.0347c.4543 0 .8006-.0265 1.0245-.0742.2304-.0477.4204-.1357.5694-.2648.1556-.1218.2642-.298.3251-.5219.0611-.2238.1021-.6648.1021-1.3224v-2.5832c0-.6986-.0271-1.1668-.0742-1.4039-.041-.237-.1431-.4543-.3126-.6437-.1695-.1973-.4198-.3324-.7456-.421-.3191-.0808-.8542-.1285-1.7694-.1285h-1.4244v7.3636h2.3051zm5.14-1.7827c0 .3523-.0199.5762-.0544.6708-.033.0947-.1894.1424-.3046.1424-.1086 0-.19-.0477-.2238-.1351-.041-.0887-.0609-.2986-.0609-.6238v-1.9469c0-.3324.0199-.5423.0543-.6237.0338-.0808.1086-.122.2171-.122.1153 0 .2709.0412.3114.1425.041.0947.0609.2986.0609.6032v1.8926zm-2.4747-5.5809v7.3636h1.7157l.1152-.4675c.1556.1894.3251.3324.5152.4271.1828.0881.4608.1357.678.1357.3047 0 .5629-.0748.7802-.237.2165-.1562.3589-.3462.4198-.5628.0543-.2173.0887-.543.0887-.9841v-2.0675c0-.4409-.0139-.7324-.0344-.8681-.0199-.1357-.0742-.2781-.1695-.4204-.1021-.1425-.2437-.251-.4272-.3325-.1834-.0742-.3999-.1152-.6576-.1152-.2172 0-.4952.0477-.6846.1285-.1835.0887-.353.2238-.5086.4007V8.2603h-1.8309z",
};

function SocialGlyph({ platform }: { platform: SocialPlatform }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={SOCIAL_PATHS[platform]} />
    </svg>
  );
}

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const ACTIVE_QUERY = "(min-width: 861px) and (prefers-reduced-motion: no-preference)";

// Timeline positions normalized 0..1 across the single-viewport uncover (bottom → top).
const BG_PARALLAX = 12;
const CARD_AT = 0.22;
const WORDMARK_AT = 0.26;
const SOCIAL_AT = 0.34;
const NAV_AT = 0.4;
const RULE_AT = 0.5;
const META_AT = 0.54;
const CTA_AT = 0.7;

export type FooterLink = { label: string; href: string };
export type FooterSocial = { platform: SocialPlatform; href: string; label: string };

export type RevealFooterProps = {
  headline: string;
  sub?: string;
  buttonLabel: string;
  ctaHref: string;
  links: FooterLink[];
  social?: readonly FooterSocial[];
  /** Two legal links flanking the wordmark: [0] left, [1] right. Rendered only if two supplied. */
  legalLinks?: FooterLink[];
  rights: string;
  copyrightName: string;
  /** Giant display wordmark bleeding off the card bottom. */
  wordmark: string;
  bgImage: string;
};

export function RevealFooter({
  headline,
  sub,
  buttonLabel,
  ctaHref,
  links,
  social,
  legalLinks,
  rights,
  copyrightName,
  wordmark,
  bgImage,
}: RevealFooterProps) {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useIso(() => {
    const footer = footerRef.current;
    const track = trackRef.current;
    if (!footer || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(ACTIVE_QUERY, () => {
      const ctx = gsap.context(() => {
        const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, footer);
        const bg = footer.querySelector<HTMLElement>("[data-footer-bg]");
        const card = footer.querySelector<HTMLElement>("[data-footer-card]");
        const letters = q("[data-footer-letter]");
        const ctaItems = q("[data-footer-cta]");
        const rule = footer.querySelector<HTMLElement>("[data-footer-rule]");
        const navItems = q("[data-footer-nav]");
        const socialItems = q("[data-footer-social]");
        const metaItems = q("[data-footer-content]");
        const legalItems = q("[data-footer-legal]");

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top bottom", // reveal begins as the track enters from the bottom
            end: "bottom bottom", // footer fully uncovered + sequence complete
            scrub: true,
          },
        });

        if (bg) tl.fromTo(bg, { yPercent: BG_PARALLAX }, { yPercent: 0, duration: 1, ease: "none" }, 0);
        if (card)
          tl.fromTo(card, { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 0.2, ease: "power2.out" }, CARD_AT);
        if (letters.length)
          tl.fromTo(letters, { autoAlpha: 0, yPercent: 80 }, { autoAlpha: 1, yPercent: 0, duration: 0.3, ease: "power3.out", stagger: { each: 0.022 } }, WORDMARK_AT);
        if (legalItems.length)
          tl.fromTo(legalItems, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out", stagger: 0.05 }, WORDMARK_AT);
        if (socialItems.length)
          tl.fromTo(socialItems, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out", stagger: 0.04 }, SOCIAL_AT);
        if (navItems.length)
          tl.fromTo(navItems, { autoAlpha: 0, x: -28 }, { autoAlpha: 1, x: 0, duration: 0.22, ease: "power2.out", stagger: { each: 0.05, from: "start" } }, NAV_AT);
        if (rule)
          tl.fromTo(rule, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.16, ease: "power2.out" }, RULE_AT);
        if (metaItems.length)
          tl.fromTo(metaItems, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.2, ease: "power2.out", stagger: 0.05 }, META_AT);
        if (ctaItems.length)
          tl.fromTo(ctaItems, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out", stagger: 0.04 }, CTA_AT);
      }, footer);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <style>{css}</style>
      {/* Scroll distance for the reveal (one viewport). */}
      <div ref={trackRef} className="ft-track" aria-hidden="true" />

      <footer ref={footerRef} className="ft-footer" aria-labelledby="ft-cta-heading">
        <div className="ft-bg" data-footer-bg aria-hidden="true">
          <Image src={bgImage} alt="" fill sizes="100vw" className="ft-bgImg" />
          <div className="ft-scrim" />
        </div>

        <div className="ft-inner">
          {/* Upper half — the closing ask. */}
          <div className="ft-cta">
            <h2 id="ft-cta-heading" className="ft-headline" data-footer-cta>
              {headline}
            </h2>
            {sub ? (
              <p className="ft-sub" data-footer-cta>
                {sub}
              </p>
            ) : null}
            <div className="ft-action" data-footer-cta>
              <a className="ft-button" href={ctaHref}>
                {buttonLabel} <span aria-hidden="true">&#9670;</span>
              </a>
            </div>
          </div>

          {/* Lower — the glass card. */}
          <div className="ft-card" data-footer-card>
            <div className="ft-meta">
              <span className="ft-copyright" data-footer-content>
                &copy; {year} {copyrightName}
              </span>
              <span className="ft-rule" data-footer-rule aria-hidden="true" />
              <span className="ft-rights" data-footer-content>
                {rights}
              </span>
            </div>

            <nav className="ft-nav" aria-label="Footer">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="ft-navLink" data-footer-nav>
                  {l.label}
                </a>
              ))}
            </nav>

            {social?.length ? (
              <div className="ft-social">
                {social.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    className="ft-socialLink"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-footer-social
                  >
                    <SocialGlyph platform={s.platform} />
                  </a>
                ))}
              </div>
            ) : null}

            {/* Bottom row — wordmark centered, flanked by the two legal links. */}
            <div className="ft-bottom">
              {legalLinks?.[0] ? (
                <a href={legalLinks[0].href} className="ft-legalLink" data-footer-legal>
                  {legalLinks[0].label}
                </a>
              ) : null}

              <div className="ft-wordmark" aria-hidden="true">
                {[...wordmark].map((ch, i) => (
                  <span key={i} className="ft-letter" data-footer-letter>
                    {ch}
                  </span>
                ))}
              </div>

              {legalLinks?.[1] ? (
                <a href={legalLinks[1].href} className="ft-legalLink" data-footer-legal>
                  {legalLinks[1].label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

const css = `
.ft-footer {
  position: fixed;
  inset: auto 0 0 0;
  height: 100svh;
  z-index: 0; /* below the opaque page content (z-index: 1) that uncovers it */
  overflow: hidden;
  background: var(--ft-bg, #100c08);
  color: var(--ft-fg, #fafafa);
}

/* Reveal scroll track — a normal-flow spacer that supplies the uncover distance. */
.ft-track { height: 100svh; }

/* Background photo + scrim — oversized so the parallax drift never exposes an edge. */
.ft-bg {
  position: absolute;
  inset: -16% 0;
  will-change: transform;
}
.ft-bgImg { object-fit: cover; }
.ft-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 15, 18, 0.55) 0%,
    rgba(15, 15, 18, 0.25) 38%,
    rgba(15, 15, 18, 0.35) 70%,
    rgba(15, 15, 18, 0.55) 100%
  );
}

/* Layout: CTA fills the space above the bottom-pinned card. */
.ft-inner {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-block: clamp(1rem, 4svh, 4rem) 2rem;
}
.ft-cta {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: clamp(1.5rem, 7svh, 6rem);
  text-align: center;
  gap: clamp(1rem, 3svh, 2rem);
  padding-inline: var(--ft-gutter, clamp(1.25rem, 5vw, 4rem));
}
.ft-headline {
  margin: 0;
  max-width: 18ch;
  font-family: var(--ft-font-heading, system-ui, sans-serif);
  font-weight: var(--ft-fw-heading, 100);
  font-size: var(--ft-fs-headline, clamp(2.8rem, 2rem + 4vw, 5rem));
  line-height: 1.05;
  letter-spacing: -0.015em;
  text-wrap: balance;
}
.ft-sub {
  margin: 0;
  max-width: 52ch;
  font-family: var(--ft-font-body, system-ui, sans-serif);
  font-size: var(--ft-fs-sub, clamp(1rem, 0.96rem + 0.2vw, 1.125rem));
  line-height: 1.65;
  color: var(--ft-muted, #a6a7ab);
}
.ft-action { display: flex; margin-top: 0.5rem; }
.ft-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.6rem;
  background: var(--ft-fg, #fafafa);
  color: var(--ft-bg, #100c08);
  font-family: var(--ft-font-body, system-ui, sans-serif);
  font-size: var(--ft-fs-link, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
  letter-spacing: 0.02em;
  text-transform: uppercase;
  text-decoration: none;
}
.ft-button:focus-visible { outline: 2px solid var(--ft-fg, #fafafa); outline-offset: 2px; }

/* Glass card — near full width, pinned to the bottom. */
.ft-card {
  flex: none;
  align-self: center;
  width: 95vw;
  min-height: min(42svh, 38rem);
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(1rem, 3svh, 2rem) 3rem 0;
  background: var(--ft-glass, rgba(244, 241, 234, 0.08));
  -webkit-backdrop-filter: blur(var(--ft-glass-blur, 16px));
  backdrop-filter: blur(var(--ft-glass-blur, 16px));
  border: 1px solid var(--ft-border, rgba(250, 250, 250, 0.18));
  overflow: hidden; /* clip the wordmark where it bleeds off the bottom */
}

/* Copyright row: name | hairline | rights. */
.ft-meta {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-family: var(--ft-font-body, system-ui, sans-serif);
  font-size: var(--ft-fs-link, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
  letter-spacing: 0.02em;
  color: var(--ft-muted, #a6a7ab);
}
.ft-copyright, .ft-rights { flex: none; white-space: nowrap; }
.ft-rule {
  flex: 1;
  height: 1px;
  background: var(--ft-border, rgba(250, 250, 250, 0.18));
  transform-origin: left center; /* wipes in along this axis */
}

/* Footer nav — evenly spread across the card. */
.ft-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem 3rem;
  margin-top: clamp(1rem, 3svh, 2rem);
  font-family: var(--ft-font-body, system-ui, sans-serif);
  font-size: var(--ft-fs-link, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
  letter-spacing: 0.02em;
  text-transform: uppercase;
  font-weight: 500;
}
.ft-navLink {
  color: var(--ft-fg, #fafafa);
  text-decoration: none;
  transition: color var(--ft-dur-base, 400ms) var(--ft-ease, cubic-bezier(0.22, 1, 0.36, 1));
}
.ft-navLink:hover { color: var(--ft-accent, #e5e4e2); }

/* Centered social row — vertically centered in the pooled card gap. */
.ft-social {
  margin-block: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  font-size: var(--ft-fs-link, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
}
.ft-socialLink {
  display: inline-flex;
  color: var(--ft-fg, #fafafa);
  transition: color var(--ft-dur-base, 400ms) var(--ft-ease, cubic-bezier(0.22, 1, 0.36, 1));
  will-change: transform;
}
.ft-socialLink svg { width: 1.5em; height: 1.5em; }
.ft-socialLink:hover { color: var(--ft-accent, #e5e4e2); }

/* Bottom row: privacy | wordmark | terms. Pinned to the card bottom so the
   wordmark bleeds off the edge even when no social row pools the gap. */
.ft-bottom {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  column-gap: 2rem;
  margin-top: auto;
}
.ft-legalLink {
  justify-self: start;
  padding-bottom: clamp(1.5rem, 4svh, 3rem);
  font-family: var(--ft-font-body, system-ui, sans-serif);
  font-size: var(--ft-fs-link, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
  letter-spacing: 0.02em;
  text-transform: uppercase;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ft-fg, #fafafa);
  text-decoration: none;
  transition: color var(--ft-dur-base, 400ms) var(--ft-ease, cubic-bezier(0.22, 1, 0.36, 1));
}
.ft-legalLink:last-child { justify-self: end; }
.ft-legalLink:hover { color: var(--ft-accent, #e5e4e2); }

/* Giant wordmark — thin, tight, bleeding off the card bottom. Bound by width AND height. */
.ft-wordmark {
  font-family: var(--ft-font-heading, system-ui, sans-serif);
  font-weight: var(--ft-fw-heading, 100);
  font-size: var(--ft-fs-wordmark, clamp(2.75rem, min(10.5vw, 20svh), 16rem));
  line-height: 0.78;
  letter-spacing: -0.03em;
  text-align: center;
  white-space: nowrap;
  color: var(--ft-fg, #fafafa);
  margin-bottom: -0.14em; /* crop the lower edge against the card bottom */
  user-select: none;
}
.ft-letter { display: inline-block; will-change: transform; }

/* ===== Small screens ===== */
@media (max-width: 768px) {
  /* Center the ask in the space above the card and keep the button clear of it. */
  .ft-cta {
    justify-content: center;
    padding-top: 1.5rem;
    padding-bottom: 2.5rem;
    gap: 1.25rem;
  }
  /* Let the card size to its content instead of forcing 42svh, which squeezed
     the CTA into the card edge on short viewports. */
  .ft-card { min-height: 0; padding: 1.5rem 1.5rem 0; }
  .ft-meta { flex-wrap: wrap; justify-content: center; text-align: center; gap: 0.4rem 1rem; }
  .ft-rule { display: none; }
  .ft-nav { justify-content: center; gap: 1.1rem 1.9rem; margin-top: 1.75rem; }
  .ft-bottom { grid-template-columns: 1fr 1fr; align-items: center; row-gap: 1.75rem; margin-top: 2.25rem; }
  .ft-legalLink { order: 1; padding-bottom: 0; justify-self: center; }
  .ft-legalLink:last-child { order: 2; justify-self: center; }
  .ft-wordmark { order: 3; grid-column: 1 / -1; }
}
`;
