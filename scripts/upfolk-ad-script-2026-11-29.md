# Upfolk ad — script, cuts and timings (2026-11-29)

Voice: ElevenLabs **Liam** (`eleven_multilingual_v2`, speed 0.96, stability 0.42, style 0.45).
Word timings: `faster-whisper small.en`, pinned to the assembled track.
30 fps, 61.0 s total (1830 frames). Two outputs from one component: `UpfolkLandscape` 1920×1080, `UpfolkPortrait` 1080×1920 (burned-in word captions).

| Cut | Scene | VO start → end | Visual |
|-----|-------|----------------|--------|
| 0.0 | The other place | 0.50 → 7.58 | Cold grey feed of our own design: "VP of Synergy" humblebrag, Premium upsell, recruiter note "Salary: competitive". Job titles / Humblebrags / Blessed highlight as spoken; "Yours shouldn't be." at 6.7. |
| 7.3 | Smash / Meet | 8.58 → 9.38 | White flash, U mark slam, wordmark slam at 8.6, characters pop, "we're the big dogs now" in Pacifico. |
| 9.9 | Who it's for | 10.18 → 12.83 | Three Upfolk characters with Founder / Freelancer / Job seeker tags. |
| 13.6 | Sign-up | 14.03 → 23.17 | Email typed → six code boxes fill → character picker → one-line profile → "You're in." |
| 23.6 | Jobs | 24.17 → 32.08 | Job list with pay chips → detail sheet, £38,000–£52,000 range bar, "top ≤ 3× bottom", grey "Salary: competitive" struck through. |
| 32.6 | The feed | 33.08 → 42.56 | Ask / Offer / Hiring / Launch / Win cards snap into view on their words with likes; a "thought leadership" post is struck and pushed away. |
| 42.6 | Import | 43.56 → 51.55 | "Drop your LinkedIn export here" → zip drops → "Reading in your browser" → drafted profile → "184 connections counted, not copied" / "They stay yours." |
| 52.4 | End card | 52.75 → 59.25 | Wordmark, "Good people and small businesses find each other.", "Join the early testers", upfolk.app, characters. Final 1.7 s: U mark + wordmark lockup. |

## Full script

> Your network was built for corporations. For job titles, for humblebrags, for people who reply blessed. Yours shouldn't be.
>
> Meet Upfolk.
>
> Built for founders, freelancers, and small teams.
>
> Sign in with your email. No password, just a six-digit code. Pick a character, add one line about what you do, and you're in. That's the whole sign-up.
>
> Jobs show the pay before you apply. A real range on every role, with the top at most three times the bottom. Not competitive. Not a mystery.
>
> A feed with actual work in it. Ask for help. Offer what you do. Hire someone good. Launch the thing. And yes, the wins too. No thought leadership.
>
> Already somewhere else? Bring your profile over in one file. It's read in your browser, and we never take your connections. They stay yours.
>
> Upfolk. Good people and small businesses find each other. Join the early testers at upfolk dot app.

## Claims verified in the repo

- Six-digit email code, no password — `convex/auth.ts` (`sixDigitCode`, provider `email-code`, 15-minute expiry), `sign-in.tsx` ("Welcome in." / "Check your inbox." / "It works for 15 minutes.").
- Jobs carry a salary range; max ≤ 3× min — `convex/lib/validation.ts` `requireSalaryRange`, `convex/jobs.ts` `createJob`.
- Roles Founder / Freelancer / Job seeker — `convex/lib/validators.ts` `roleValidator`.
- Post types Ask / Offer / Hiring / Launch / Win — `postTypeValidator`, `_components/post-card.tsx` tints.
- LinkedIn export read in the browser, connections counted but never taken — `landing/src/lib/linkedin.ts`, `convex/imports.ts`, `linkedin-import.tsx`.
- Tagline and CTA copy from the landing page.
- No user counts, rankings or comparative claims about other products.

## Honesty notes

- The grey network is our own generic corporate-network mock. No LinkedIn logo, blue, UI or screenshots.
- LinkedIn is named only as plain text in the import dropzone.
- Every person, job, post and number is invented demo data; "Demo data shown" is on screen throughout.
- All people are Upfolk colour characters ported from `_components/character.tsx`; no stock faces.
- Music: numpy score at 104 BPM, hits on every cut, sidechain ducking under the voice.
