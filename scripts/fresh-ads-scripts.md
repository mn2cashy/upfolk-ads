# three fresh upfolk ads (my own concepts, 2026-11-29)

no constraint from the original brief. three different tones, three voices, three art directions. each rendered landscape 1920x1080 and portrait 1080x1920 from one component per ad.

## 1. competitive — dry comedy, voice Will, 33.2 s
| cut | VO | visual |
|-----|----|--------|
| 0.5 | Your job ad says competitive salary. You know what that means? Nothing. | grey card "Competitive salary", clay strike, "means nothing." |
| 6.5 | It means they'll pay you whatever you don't ask for. | same card, punchline line. |
| 9.8 | On Upfolk, the pay is on the card before you apply... | hard turn to warm paper. giant £38,000–£52,000, "on the card" stamp, job row, "top ≤ 3× bottom". |
| 17.9 | And the people hiring are the people you'll actually work with... | three Upfolk characters with real names and roles. |
| 25.7 | Upfolk. Good people and small businesses find each other. upfolk dot app. | wordmark + tagline lockup. |

## 2. ninepm — warm/cinematic, voice George, 32.7 s
| cut | VO | visual |
|-----|----|--------|
| 0.5 | It's nine at night. You're still quoting a job you should have priced on Monday. | dark warm desk, amber 9:00, laptop glow with an unsigned invoice. |
| 5.5 | You didn't start your own thing to spend evenings doing admin and chasing invoices. | coffee cup, "you didn't start your own thing to do admin". |
| 11.0 | Upfolk is where small businesses and good people find each other... | cut to paper: wordmark + five characters pop in. |
| 19.5 | A feed of actual work. Jobs with the pay on the front... | three post cards + pay chips. |
| 27.0 | Close the laptop. Upfolk. upfolk dot app. | back to dark, laptop shuts, white wordmark + U mark. |

## 3. the small list — kinetic type, voice Liam, 31.5 s
| cut | VO | visual |
|-----|----|--------|
| 0.5 | Big network. Five thousand connections. Zero people you'd actually call. | giant grey 5,000 / connections / clay 0. |
| 5.1 | Small network. Forty people who do things... | giant clay 40, six characters. |
| 10.4 | Upfolk is the small list. Founders, freelancers, job seekers, small businesses... | "the small list" + four role words slam in. |
| 19.4 | Ask. Offer. Hire. Launch. Win. That's it. No thought leadership. | five big coloured type chips. |
| 25.4 | Upfolk. Good people find each other. upfolk dot app. | wordmark + tagline. |

## production
- VO: ElevenLabs `eleven_multilingual_v2`, three different voices, per-line mp3s assembled with whisper word timings.
- Music: numpy score per ad — 112 bpm dry plucks, 88 bpm brushed pads, 126 bpm four-on-floor; sidechained under the voice.
- All people are Upfolk colour characters from `character.tsx`. All data invented, "Demo data shown" on screen.
- Rendered on GitHub Actions only: public repo `mn2cashy/upfolk-ads`, no keys committed.
