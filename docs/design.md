# Design

The agreed look is in `_reference/`: the video, the prototype and the stills. This page gives the numbers and the rules.

## Colours

| Token | Day | Night | Use |
|---|---|---|---|
| `page` | `#FDFEFC` | `#14242B` | Reading pages |
| `text` | `#14242B` | `#EEF3F1` | Text |
| `panel` | `#EDF3F1` | `#1D323B` | Figures, quiet boxes |
| `line` | `#C9D6D2` | `#35505A` | Rules in lists and tables |
| `sky` | `#EAF3F7` | `#2A3978` | Behind the skyline |
| `wall` | `#BFD3CF` | `#2B3350` | The compound wall |
| `ground` | `#A34E2E` | `#2A1512` | Red murram soil |
| `lamp` | | `#FFC95C` | Lit windows, the main button at night |
| `cream` | | `#FFF3D6` | Text on the night sky |

| Gate | Steel | Ironwork | Lettering |
|---|---|---|---|
| soloist-hub | `#0E6A66` | `#7FC7BF` | white, 6.4:1 |
| Censorship monitor | `#7A1F35` | `#E39AA8` | white, 10.1:1 |
| Isles of N | `#2148B0` | `#A9C0FF` | white, 8.0:1 |
| localdoor | `#9A6400` | `#FFDF94` | white, 5.0:1 |
| Ticket exchange | `#2E7541` | `#A5DBB0` | white, 5.6:1 |

The video paints localdoor `#B77A06`. White on that is only 3.6:1, so use `#9A6400` behind small text. The gate's leaves keep the lighter steel, and the sign behind the lettering uses the darker one.

Checked pairs: ink on the page 15.8:1, ink on the sky 14.2:1, ink on the darkest pale tower 8.8:1, white on the ground 5.7:1, cream on the night sky 9.7:1. The smaller colours, such as the coping, the posts and the light behind a gate, are in `src/ui/palette.ts`. Any new pair needs 4.5:1, or 3:1 for text of 24 px and up.

Each project's colour is reused on its own page and nowhere else.

## Type

| Use | Face | Notes |
|---|---|---|
| Headlines, signs, gate names | Anybody, weight 800, width 112% | One file with only this weight and width. Square curves, like letters cut from steel plate |
| Everything else | Atkinson Hyperlegible Next, 400 and 700 | Drawn for people with low vision |

Self-host both with `next/font/local`. The original files and their licences are in `_reference/prototype/fonts/`. `anybody.woff2` is cut from the variable original with fontTools: `fonttools varLib.instancer anybody-latin-standard-normal.woff2 wght=800 wdth=112`, saved as WOFF2. Another weight or width needs a new cut.

Sizes: body 18 px, lead 22 px, headline `clamp(2.25rem, 5vw, 5.25rem)`, page title `clamp(2.25rem, 4.5vw, 4.5rem)`. Lines of reading text stay under 70 characters. No all-caps labels.

## The street

- From back to front: sky, pale skyline, wall with a light coping, gates, ground, the small matatu. The bougainvillea hangs from the top right corner, in front of the skyline.
- The headline sits on the sky, over the skyline. The skyline must stay pale enough to read across.
- Place the skyline so that the top of KICC shows above the headline or beside it, never cut off.
- Each gate has a coloured sign above it, two leaves of ribbed sheet steel, welded ironwork, white posts, and its status on the ground below.
- The ironwork is a drawing of the project: sound rings for soloist-hub, a chart with one spike for the monitor, a tree over waves for Isles of N, a grid of small ports with one lit for localdoor, seats and a ticket for the ticket exchange.
- On a phone, the gates become a row that scrolls sideways and snaps. The next gate always peeks in, so people know there is more.

## Motion

| Moment | What moves | Time |
|---|---|---|
| Pointing at a gate, or focusing it | Leaves crack open to about 24°, light shows behind | 200 ms |
| Opening a gate | Leaves swing to about 110° while the view moves in, then the page dissolves in through the doorway | About 1 second in all |
| Going back to the street | The view moves out of the gate while its leaves close | 700 ms |
| Reaching the contact section at night | The five gates open to 38°, one after another | 1 s each, 220 ms apart |
| A figure on a case study | Plays once: two requests at a gate, a knock on three doors, or a bar that grows while its number counts up | 5 s, 5 s, 1.2 s |
| The row on the story page | Drifts to the end and back. Rests while the mouse or keyboard is on it, and 3 s after it was used | 40 px a second |
| Clicking the headlight | See below | 500 ms |
| Day to night | Colours fade, lamps come on | 600 ms |

Animate only `transform`, `translate` and `opacity`, apart from the counting number and the story row, which really scrolls. Nothing else on the site moves by itself: no fade-ins on scroll and no floating shapes.

**The motion choice.** A button in the footer of every page says `Turn motion on` or `Turn motion off`. It works at once and is remembered. Until it is used, the site follows the visitor's own reduced motion setting, also when that changes.

**With motion off:** no swinging, zooming or driving. States change at once. Gates still show that they are focused, with the outline and the light behind them.

## The opening

First visit to `/` only. Play the first 9 seconds of the prototype to see it.

| Time | What happens |
|---|---|
| 0 s | Nairobi at blue hour. The skyline, the expressway, Garden City with its solar parking roof, acacias, light scratches of green savannah grass |
| 0 s | The first sentence is there before the scene has loaded. `Sound off` and `Skip` come with the scene |
| 0.5 to 4 s | The 17B drives in from the left and stops in the middle. It shakes a little while it drives. Nine small cars cross the expressway, in both directions |
| 2.5 s | Second sentence appears |
| 5.6 s | The headlight flashes twice, waits, and repeats. The hint appears beside it |
| Click | 0 to 250 ms: night fades to day. 0 to 420 ms: the view zooms in on the headlight. 240 to 480 ms: the street fades in and settles from 90% to full size |

Rules:

- **It must never block anyone.** `Skip`, the Escape key and the headlight all lead to the street. The headlight works from the first second, before the matatu stops.
- The headlight is a real `<button>` at least 48 px wide, and gets focus when the opening starts. The page behind is `inert`.
- The home page is always in the HTML. The opening lies over it, so search engines and people without JavaScript get the street.
- It is skipped when someone arrives at any other page, follows a link with `#`, or has seen it before. If its files take longer than 4 seconds, the visitor gets the street, and the opening on the next visit.
- With motion off: a still picture, the full text, the headlight glowing steadily, and an instant change on click. `Turn motion on` stands below the other buttons and plays the opening from the start.
- **Never flash more than three times in any second.** Two soft pulses of the lamp and its glow are fine. The whole screen never flashes.
- Sound is off until someone turns it on, on every visit.
- It always ends in the morning, also at night and also with `Skip` or Escape. That is not saved as a choice, so a reload follows Nairobi time again.

**The hoot:** two notes together, 415 Hz and 523 Hz, for 200 ms, twice, 150 ms apart, at low volume. Make it with the Web Audio API, so there is no sound file. `_reference/drawings/hoot.wav` is how it should sound.

**The matatu:** blue, with a yellow band. `Metro Trans` on the side, `17B` in the window, `Seasons to KCA` on the roof board, and stripes in the five gate colours. Metro Trans is a real operator: its name in plain lettering only, never its logo or bus colours. The buildings carry no company logos.

## Day and night

- The site follows the time in Nairobi: day from 06:30 to 18:30, night otherwise. That is chosen when the page loads, so the colours never change while someone reads. The button in the menu shows that time, switches the theme, and remembers the choice.
- Night applies to every page, not only the street.
- At night on the home page, the lamps above the gates come on and warm light shows through the gaps.

## Behind the gates

- White page, a strip of the opened gate down the left side on wide screens, title, one-sentence lead, facts at the side, then the four parts.
- On a phone, the gate strip becomes a band across the top.
- The story page is a row of drawings standing on a line of red soil. On wide screens it drifts sideways, with a red slider under it and a pause button. The mouse can also pull it along by its pictures. The mouse wheel scrolls the page, never the row. On a phone it is a normal column. The portrait stands in its own gate at the start.

## Accessibility floor

- Everything works by keyboard, in a sensible order, with a clear focus outline of at least 3 px.
- A skip link to the main content on every page.
- Drawings that carry meaning have a text alternative. Decoration is hidden from screen readers.
- Touch targets are at least 44 px.
- The page works at 200% zoom and at 320 px wide.
