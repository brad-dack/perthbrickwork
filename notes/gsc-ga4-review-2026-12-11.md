# Search Console + GA4 review, 11 December 2026

Source: the automated full SEO audit run 2026-12-11 (DataForSEO, Search Console, GA4, leads).
Changes from it were applied on 2026-12-11. Compare the next run against these numbers.

## Periods and filters

- **Now:** 2026-11-11 to 2026-12-08 (28 days). Prev: the 28 days before. Australia only.
- Site age at run: 130 days.
- The November changes (`ebbbe23`) went live 2026-11-15, so this window is almost entirely after them.
- First run with lead attribution by landing page.

## Headline numbers

| | Now | Prev |
| --- | --- | --- |
| Impressions | 4,332 | 3,594 |
| Clicks | 10 | 29 |
| Sessions (GA4) | 37 (29 from search) | 43 |
| Call clicks + form leads per session | 5.4% | too few to compare |

Impressions by position: 1-10 1%, 11-20 1%, 21-50 43%, beyond 50 55%. Average position 53.8.
Leads: 2 form leads, 0 voicemails, 0 missed calls, 0 call clicks, 4 form starts.

## Queries to track (against the November baseline)

| Query | November | Now | Owner page |
| --- | --- | --- | --- |
| tuckpointing perth | heritage 63 @ 36.5; tuckpointing 58 @ 51.5 | tuckpointing 58 @ 42.4; heritage 56 @ 46.5 | tuckpointing |
| tuck pointing perth | tuckpointing 65 @ 40.9; heritage 61 @ 48.2 | tuckpointing 78 @ 45.2; heritage 60 @ 54.0 | tuckpointing |
| perth tuckpointing | heritage 37 @ 46.3; home 36 @ 42.6 | tuckpointing 33 @ 38.5; heritage 22 @ 46.4 | tuckpointing |
| tuck pointer perth | - | tuckpointing 50 @ 25.9 | tuckpointing |
| tuckpointing perth cost | @ 12.9 | tuckpointing 46 @ 55.2; cost guide 27 @ 43.6 | tuckpointing |
| brick repointing perth | home 67 @ 48.8; restoration 65 @ 48.4; tuckpointing 65 @ 54.3 | tuckpointing 66 @ 52.7; restoration 55 @ 55.9; home 14 @ 56.7 | tuckpointing |
| brick repairs perth | restoration 68 @ 49.2; home 66 @ 53.3 | home 59 @ 36.2; restoration 57 @ 53.8; crack stitching 39 @ 68.0 | crack stitching |
| brick repair perth | home 62 @ 51.0; restoration 62 @ 53.8 | restoration 58 @ 47.4; home 35 @ 48.4 | crack stitching |
| brick restoration perth | restoration 62 @ 33.5 | restoration 63 @ 34.7 | restoration |
| brick wall maintenance | - | restoration 136 @ 85.3 | restoration |
| brick maintenance | - | restoration 89 @ 73.6 | restoration |
| lintel replacement perth | lintel 51 @ 22.6 | lintel 78 @ 20.9 | lintel |
| window lintel repair | lintel 67 @ 54.6 | lintel 59 @ 46.1 | lintel |
| crack stitching perth | crack stitching 47 @ 29.9 | crack stitching 57 @ 28.5 | crack stitching |
| cost to rebuild brick wall | cost guide 36 @ 52.3 | cost guide 32 @ 58.3 | cost guide (kept there on purpose) |

DataForSEO (mobile, Perth): not in the top 50 for any of the eight tracked keywords. Organic top 3s are
mostly directories; a map pack shows on six of them.

## Landing pages (GA4)

| Landing page | Sessions | From search | Call clicks | Form starts | Form leads |
| --- | --- | --- | --- | --- | --- |
| /bricking-up-and-new-openings | 13 | 11 | 0 | 4 | 1 |
| /brick-fences-boundary-walls | 13 | 13 | 0 | 0 | 0 |
| /about | 4 | 2 | 0 | 0 | 0 |
| /brick-repairs-crack-stitching | 2 | 1 | 0 | 0 | 0 |
| others | 1 or 0 each | | 0 | 0 | 0 |

## Audit findings not acted on, and why

- "federation tuckpointing" in the heritage title and H1: trade mark (`d493f5a`).
- Heritage page position drop (41.6 to 47.0): expected after it was moved off the tuckpointing queries.
- "repointing perth" (36 to 10 impressions): the November tuckpointing retitle dropped the exact phrase. The
  tuckpointing queries gained more, so the title stays.
- "repointing mortar", "brickwork fretting": low volume, within normal variation.
- Wall maintenance and wall repair queries to the fences page: maintenance belongs on restoration, house-wall
  repairs on crack stitching.
- "cost to rebuild brick wall" to fences: the cost guide answers it.
- Restoration page Lighthouse 75 / TBT 1038 ms: one lab run, LCP 2.4 s. Not chased.
- llms.txt: low value, skipped.

## Action list from this run

All copy changes are in `config.js`, baked 2026-12-11.

| # | Status | Change |
| --- | --- | --- |
| 1 | done | Fences and restoration calls to action no longer ask for photos (the form has no upload); "we will tell you" on fences and a crack stitching FAQ now says the bricklayer tells you |
| 2 | done | About: the fence table is described as drawn from each council's published documents, matching the fences page |
| 3 | done | Home H1 `Find a bricklayer in Perth` (title unchanged) |
| 4 | done | Fences: call link added to the three mid-page calls to action |
| 5 | done | Bricking-up form starts: 2 of 4 became leads (12 Nov Padbury, unattributed but carrying the page's preset job text; 6 Dec East Victoria Park). The other 2 were never submitted: no `leads` rows, no spam rows, and no `ops_events` failures (lead_insert_failed, unmatched_form, turnstile_unavailable, redirect_refused) in the window. No form change. A 14 Nov tuckpointing form (Dayton) shows `held` in `leads` but is in the dashboard's Deleted tab (archived), so it was already dealt with |
| 6 | done | Tuckpointing history and "Why so few people do it" moved from heritage to tuckpointing; heritage keeps a short "Tuckpointing on heritage homes" section linking to it |
| 7 | done | Restoration H2 `Brick wall maintenance: start with what the wall is telling you` |
| 8 | done | Crack stitching: h3 "Can damaged bricks be repaired?" under Brick wall repairs |
| 9 | done | Crack stitching diagnosis section: horizontal lintel crack paragraph linking "lintel replacement in Perth" |
| 10 | done | Cost guide FAQ and home cost section link to tuckpointing as "what tuckpointing costs in Perth" |
| 11 | done | Tuckpointing FAQ "What time of year is best for repointing?"; crack stitching FAQ renamed "Does crack stitching work, and does it fix the cause?" |
| 12 | done | URL Inspection on /brick-extensions-additions.html (11 Dec): URL is on Google, page is indexed, breadcrumbs valid. Its missing impressions are a ranking question, not indexing |

## What to check next run (on or after ~2027-01-08 for a clean 28 days)

- Heritage page impressions on the tuckpointing queries should fall; tuckpointing page should pick them up.
- "brick repairs perth": does crack stitching close the gap on the homepage?
- "lintel replacement perth": still near 20, or into the teens?
- "tuckpointing perth cost": back towards the cost-related positions on the tuckpointing page?
- Fences page: any call clicks or form starts now there is a call link mid-page?
- Bricking-up form starts against leads.
