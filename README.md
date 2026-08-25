# Three Axis Graphics

Portfolio site for a vehicle graphics shop in Ottawa, Ontario.
Astro + Tailwind, no CMS. See `CLAUDE.md` for the design rules and
`AGENTS.md` for the dev-server commands.

## Pages

| Route | What it is |
| --- | --- |
| `/` | The reel. One photograph per section, full-bleed, with a lockup of a few words on it. Everything that has to be read is a link out from the index at the bottom. |
| `/work/` | The full gallery, one tile per photo, driven by `src/content/projects/`. |
| `/services/` | The four services in detail — what each is for and what it is not for. |
| `/materials/` | Colour library and material codes. |
| `/contact/` | Quote form and shop details. |
| `/lab/` | Test bench for the squeegee. `noindex`, not linked. |

## Media

Two kinds of image live in this repo and they are **not** interchangeable.

### `src/assets/projects/` — photographs

Phone photos of real jobs, shot in the yard. These are what the
`/work/` gallery and the squeegee reveal use, because the point of a
before/after is that both frames are the same actual vehicle. A few
"before" clean plates are AI-generated and are flagged as such in a
comment in the project's `.md` file.

### `src/assets/story/` — studio restagings

Adobe Firefly renders of the shop's own completed jobs, restaged under
studio and street lighting. Same vehicles, same graphics, staged
lighting. They carry the homepage story and the `/materials/` page.

They are deliberately kept **out** of `/work/` — that page says every
vehicle on it left the shop, and a render is not a job photo.

### `public/media/` — the scroll-scrubbed clips

Two silent clips, each at two widths. Nothing autoplays: `ScrubVideo`
ties `currentTime` to how far the panel has travelled through the
viewport, so scrolling turns the vehicle.

That only looks smooth because of how they are encoded — a keyframe
every five frames and no B-frames, so seeking to an arbitrary time
never has to decode far. A normal web encode (keyframe every two
seconds) scrubs in visible steps. To re-cut one:

```
ffmpeg -i source.mp4 -t 5 -an -vf "scale=1280:-2:flags=lanczos,fps=20" \
  -c:v libx264 -profile:v high -preset slow -crf 27 \
  -g 5 -keyint_min 5 -sc_threshold 0 -bf 0 \
  -pix_fmt yuv420p -movflags +faststart out-1280.mp4
```

Repeat at `scale=854` for the phone variant. The poster image is frame
zero, exported to `src/assets/story/<name>-poster.jpg` so it goes
through `astro:assets` — `ScrubVideo` normalises the scrub so that the
panel's position at load is also frame zero, which keeps the swap from
poster to video invisible.

Under `prefers-reduced-motion`, Data Saver, or no JavaScript, the video
is never requested and the poster is the whole component.

## The map

`MapPanel.astro` is not an embed. The road network in it is real
OpenStreetMap geometry for the square kilometre around the shop,
projected to Web Mercator and baked into the component as plain SVG
paths — no API key, no third-party request, no tracker, and it takes
the site's own colours instead of fighting a provider's stylesheet.

**Map data is ODbL. The attribution in the corner is a licence
condition — do not remove it.**

If the shop ever moves, the address lives in `src/lib/site.ts` and the
artwork has to be regenerated to match:

1. Geocode the new address (OSM Nominatim) and update `site.geo`.
2. Query Overpass for `highway`, `waterway` and `natural=water` ways
   in a bounding box centred on that point.
3. Project, simplify (Douglas–Peucker), and re-emit the `<path>` data
   in `MapPanel.astro`. The marker is positioned inside the SVG in the
   same coordinate space, so it stays on the right junction however
   the stage crops the artwork.

## Layout language

Dark ground, full-bleed media, type sitting on the picture. The
pieces that make it, all in `src/components/`:

| Component | What it is for |
| --- | --- |
| `Cinema` | A full-bleed stage. `media` slot fills it, the default slot floats over it. `scrim` picks a gradient to match where the type sits; `dim` adds a flat darkening pass for a bright shot. |
| `Lockup` | The house headline — a short script line riding over light serif caps. Keep `script` to three words. |
| `Collage` | Three staggered frames running off both edges of the screen. Put the least important frames on the outside; two of the three are cropped by the viewport. |
| `IndexRows` | The way off the page: numbered rows, hairlines, and a thumbnail that only appears on hover, filling space that was empty. |
| `HScroll` | The pinned gallery that runs sideways as the page scrolls down. Falls back to a native swipeable scroller with no JS and under reduced motion — hijacking the scroll axis is exactly what a vestibular disorder cannot tolerate. |
| `MapPanel` | Where the shop is, drawn from real OSM geometry. See above. |
| `Reveal` | Sits once in the layout. Anything marked `data-reveal` rises as it enters; `data-reveal="chars"` splits a line into characters and staggers them. |
| `StoryShot` / `ScrubVideo` | A photo / a scroll-scrubbed clip. Both take `fill` to hand themselves to a `Cinema` stage, and `focus` to aim a cover crop. |

`u-bleed` widens an element to its full-width ancestor. It uses
`100%`, **not** `100vw`: 100vw includes the scrollbar, and hiding the
overflow that creates turns `<html>` into a scroll container — which
silently kills every `position: sticky` on the page, the pinned
gallery included. Clip on the specific container that needs it
(`.page`, `.wrap--loose`) and never on the document.

All scroll-driven work goes through `src/lib/scroll.ts` — one rAF
loop for the whole page. Its throttle cancels and reschedules rather
than latching on a boolean, because a frame scheduled while the tab
is backgrounded may never run, and a "already queued" flag would then
swallow every scroll after it for the rest of the session.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server on http://localhost:4321 |
| `npm run dev:fresh` | Same, after clearing Vite's cache — see below |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview the build |

### When the dev server disagrees with the code

Astro's scoped `<style>` blocks are transformed once and cached by
Vite. Editing *inside* a rule hot-reloads fine, but **adding, removing
or moving whole rules can leave the old stylesheet being served** while
the markup updates around it. The result is a page that is a mix of two
versions — a `height` from a layout you reverted, a `position` from
before you changed it — and no amount of reloading the browser fixes
it, because the browser is being sent the stale file.

It has bitten this project three times. If the page disagrees with the
source, that is the first thing to suspect:

```
npm run dev:fresh
```

The built output is the tiebreaker and never has this problem:

```
npm run build && npm run preview
```
