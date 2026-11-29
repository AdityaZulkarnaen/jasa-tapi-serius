# JTS design system

World: a Japanese station **stamp-rally card** for a shopping trip. Each buying step is a station with its own stamp; the event is a train ticket; news runs on an LED departure board. Fun, loud, all-caps voice in Indonesian, exact about money and deadlines.

## Color (tokens in `app/globals.css` `@theme`)
| Token | Hex | Role |
|---|---|---|
| `shu` | #e8322c | JTS hinomaru red (from logo). Primary CTA, hanko ink, emphasis words |
| `pop` | #ffd21f | POP signage yellow. Hero + group section fields, highlights |
| `eki` | #1d2c6b | Station-sign indigo. Rules section, ticket headers, chat panel |
| `rail` | #12925a | Train-line green. Route line, station badges, price ticket |
| `sumi` | #16130f | Ink. Text, 2–3px outlines, LED board, footer |
| `card` | #fffdf7 | Card stock. Default ground |
| `led` | #ffb52e | LED amber text on sumi |
| `sakura` / `sakura-soft` | #ff8fb3 / #ffe3ea | Sakura canopy, cranes, petals; group section field |
| `dusk` | #ffb23e | Horizon end of the hero sky (`.sky-dusk`) |

Color owns whole sections (dusk sky → card → sakura → card → seigaiha indigo → card → red → skyline → ink). The only gradient is the hero sky.

## Type
- Display: **Dela Gothic One** (`font-display`), headings, numbers, buttons. Tracking ≥ -0.03em, max 6rem.
- Body: **M PLUS Rounded 1c** 500/800 (`font-sans`).
- Katakana is a secondary line *under* a title (station-sign convention), never a kicker above it.
- Money/time use `.tabular`.

## Components
- **Hanko** (`components/Hanko.tsx`): red double-ring stamp; presses in on scroll (`trigger="scroll"`), on action (`"now"`), or static.
- **Station badge**: rounded square, 3px rail border, "JTS" + 2-digit number.
- **Stamp slot**: 96px dashed circle with a 24px stroke-2 icon (`components/Icon.tsx`).
- **Ticket** (`.ticket-edge`): perforation notches via radial mask, colored header band, dashed tear line.
- **Gacha capsule**: oval, clear tinted dome with item, solid colored bowl, thin seam. Never red/white with a black band.
- **Speech bubbles**: 22px radius with one tight corner pointing at the speaker.
- Containers: 3px `sumi` border + 22–28px radius; buttons are pills with soft colored shadow (no hard offset shadow).

## Scenery (`components/Scenery.tsx`)
Flat faceted vector, hand-written SVG geometry (no rasters), in the style of layered campus-event hero art:
- `HeroScene`: hinomaru sun behind faceted Mt Fuji, five-tier pagoda, torii, small Tokyo Tower, sakura trees, grass band. `xMidYMax slice` keeps Fuji centered on phones.
- `Crane` (origami orizuru), `Petals` (falling sakura, CSS), `LanternString` (matsuri lanterns, swing), `Skyline` (Tokyo silhouette with Tokyo Tower + Skytree, top of footer).
- Matsuri (`components/Matsuri.tsx`): `YataiRow` festival stalls (striped scalloped awnings, noren, goods, wooden counters, nobori flags) and `Hanabi` fireworks; used in the group section on the `.matsuri-sky` field.
- `.seigaiha` wave pattern is the only background texture, used on indigo surfaces.

## Motion
One signature: the hanko press (`stamp-press` + `ink-ring`). Ambient: LED marquee, falling petals, gliding cranes, swinging lanterns, small hover lifts. All disabled under `prefers-reduced-motion`.
