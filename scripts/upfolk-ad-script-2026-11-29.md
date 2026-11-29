# Upfolk ad v2 — character-led script, cuts and timings (2026-11-29)

**New version, replaces the cold-open cut.** Opens with an Upfolk character introducing herself and the product by name before any UI. Voice: ElevenLabs **Liam** (`eleven_multilingual_v2`, speed 0.96). 30 fps, 59.0 s total (1770 frames). One component, two outputs: `UpfolkLandscape` 1920×1080 and `UpfolkPortrait` 1080×1920 with burned-in word captions.

| Cut | Scene | VO start → end | Visual |
|-----|-------|----------------|--------|
| 0.0 | **Introduction** | 0.50 → 11.09 | Ada Mensah, founder of Northlight Studio in Bristol, speaks to camera. "Hi. I'm Ada." bubble → lower third → wordmark slam at 5.6 → "A network for people who actually make things" → three more characters + three real-looking small-business cards. |
| 11.4 | The other place | 12.09 → 17.51 | Ada stays on screen beside a cold grey feed of our own design: job titles, humblebrags, "Salary: competitive". "So we built one that does." |
| 18.0 | Sign-up | 18.51 → 25.89 | Email typed → six code boxes → character picker → one-line profile → done. |
| 26.3 | Jobs | 26.89 → 31.77 | Job list with pay chips → detail sheet, £38,000–£52,000 range, "top ≤ 3× bottom". |
| 32.3 | The feed | 32.77 → 41.01 | Ask / Offer / Hiring / Launch / Win cards snap in on their words with likes; "thought leadership" is struck away. |
| 41.5 | Import | 42.01 → 49.52 | "LinkedIn export" zip drops, read in browser, drafted profile, "connections counted, never copied". |
| 50.0 | End card | 50.52 → 56.95 | Wordmark, tagline, "Join the early testers", upfolk.app, characters. Final 1.6 s: U mark + wordmark lockup. |

## Full script

> Hi, I'm Ada. I make furniture in a two-person workshop in Bristol. This is Upfolk. A network for people who actually make things, and the small businesses worth finding.
>
> Most networks want your job title and your humblebrags. Nobody there knows what you can do.
>
> So we built one that does. Email, six digits, no password. Pick a character. One line about what you do. Done.
>
> Every job shows the pay up front. A real range, and the top can't be more than three times the bottom.
>
> The feed is work, not thought leadership. Ask for help. Offer a skill. Hire someone good. Launch the thing. Share the win.
>
> Already somewhere else? Bring your profile in one file, read in your browser. We count your connections. We never take them.
>
> Upfolk. Good people and small businesses find each other. Join the early testers at upfolk dot app.

## Why this cut

- **Introduction first**: a named person, her work and her town, then the brand and what it's for — before the problem and the product tour.
- The presenter stays on screen in every scene, so it reads as one story rather than a stack of screen recordings.
- Cold grey "other place" is our own generic network mock: no LinkedIn logo, blue, UI or screens. LinkedIn is named only as plain text in the import dropzone.
- Every person is an Upfolk colour character ported from `_components/character.tsx`; no stock faces. All posts, jobs, businesses and numbers are invented demo data; "Demo data shown" is on screen throughout.
- Claims verified in code: 6-digit email code (`convex/auth.ts`), salary range with max ≤ 3× min (`convex/lib/validation.ts`), roles Founder/Freelancer/Job seeker (`convex/lib/validators.ts`), post types Ask/Offer/Hiring/Launch/Win, LinkedIn zip read in browser with connections never taken (`landing/src/lib/linkedin.ts`, `convex/imports.ts`).
- Music: numpy score at 104 BPM, riser into the 18 s reveal, hits on every cut, sidechain ducking under the voice.
