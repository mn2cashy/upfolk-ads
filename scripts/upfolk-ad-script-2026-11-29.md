# Upfolk ad — script and timings (2026-11-29)

Voice: ElevenLabs, Liam (try against Jamie). 30 fps. VO starts 0.5 s in.
Target 60-63 s, ~137 words. Every claim checked against the repo (see notes).

| # | key | VO | visual |
|---|-----|----|--------|
| 1 | hook | Your network was built for corporations. For job titles and humblebrags. Yours shouldn't be. | Grey "other place" feed: humblebrag, Premium upsell, recruiter DM with "Salary: competitive" |
| 2 | meet | Meet Upfolk. | Wordmark slam on warm paper, characters pop |
| 3 | signup | Sign in with your email. No password, just a six-digit code. Pick a character, add one line about what you do, and you're in. | Email field, 6 code boxes fill, onboarding character grid, live profile card |
| 4 | jobs | Jobs show the pay before you apply. A real range on every role, with the top at most three times the bottom. Not "competitive". | Split: grey "Salary: competitive" vs Upfolk job card + salary chip + job detail |
| 5 | feed | A feed with actual work in it. Ask for help. Offer what you do. Hire someone good. Launch the thing. And yes, the wins too. | Upfolk feed: Ask, Offer, Hiring, Launch cards, likes popping, filters |
| 6 | import | Already somewhere else? Bring your profile over in one file. It's read in your browser, and we never take your connections. | LinkedIn zip dropzone, reading, drafted profile, "connections counted, not copied" |
| 7 | cta | Upfolk. Good people and small businesses find each other. Join the early testers at upfolk dot app. | Wordmark + U mark, tagline, upfolk.app, "Join the early testers", characters |

## Claims checked in the repo
- 6-digit email code, no password: `convex/auth.ts` (`sixDigitCode`, provider `email-code`), `sign-in.tsx`.
- Salary range required, max at most 3x min: `convex/lib/validation.ts` `requireSalaryRange`, `convex/jobs.ts` `createJob`.
- Roles: Founder, Freelancer, Job seeker: `convex/lib/validators.ts` `roleValidator`.
- LinkedIn zip read in the browser; connections never sent: `landing/src/lib/linkedin.ts`, `convex/imports.ts`, `linkedin-import.tsx`.
- Post types Ask, Offer, Hiring, Launch, Win: `postTypeValidator`, post card tints.
- No user numbers, rankings or comparisons in the script.

## Notes
- Demo data only. Every person, company and post is invented. "Demo data shown" tag on screen.
- The grey network is our own design ("the other place"), not LinkedIn's UI, logo or blue.
- Music: numpy score, hits on cuts, ducks under VO.
