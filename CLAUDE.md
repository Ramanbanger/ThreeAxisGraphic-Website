# Project
Portfolio site for a vehicle graphics business in Ottawa, Ontario.
Services: cut vinyl decals, rear window graphics, partial wraps,
full printed commercial wraps, trailer and box truck graphics.

Two audiences:
- Fleet/commercial buyers: contractors, trades, food trucks, transport.
  They care about turnaround, consistency across vehicles, durability.
- Personal/custom: enthusiasts wanting decals and custom graphics.

# Signature interactions
Two, both direct manipulation, both degrading to something static.

1. Scroll-scrubbed video. The homepage hero and the fleet section
   tie a silent clip's currentTime to how far the panel has
   travelled through the viewport — scrolling turns the vehicle.
   Nothing autoplays. Under prefers-reduced-motion, Data Saver or
   no JS the video is never requested and the poster is the whole
   component. Clips must be encoded with dense keyframes or the
   scrub steps; see README.

2. The "squeegee" reveal: the visitor drags across a vehicle photo
   and the graphics appear behind the cursor, as if they are
   applying the vinyl themselves. Pointer events so it works on
   touch. Degrades to a checkbox toggle with JS off or under
   prefers-reduced-motion. It now sits mid-page rather than in the
   hero, which the scrubbed clip took over.

# Stack
Astro + Tailwind. React only where interactivity is needed.
No CMS. Projects are content files in src/content/projects/.

# Design rules
- NOT a generic agency template. Banned: chrome gradients, carbon
  fibre texture, stock highway hero images, "We Are Passionate
  About Quality" copy.
- Real work photos, or studio restagings of our own completed jobs.
  Never stock vehicles. See README for which folder is which.
- The page is dark. Ground is near-black (#0B0B0B); the photographs
  are the only light in the room.
- Photographs run full-bleed to the edges of the viewport and type
  sits directly on them. No cards, no rounded corners on media, no
  panel around a picture. Media radius is 0.
- Legibility over a photo comes from a scrim gradient (and a `dim`
  pass where the shot is bright), never from a box behind the text.
- Palette: paper #0B0B0B, lifted #141313, ink #F4F2EE, ink-2
  #B4B2AE, ink-3 #8C8A88, micro-label grey #717170. Lime #CFF56E is
  the only non-grey on the page and is spent only on things you can
  press. Evergreen survives as a brand hue, not as a surface.
- Three families: Cormorant Garamond (display serif, weight 300,
  set in caps), Pinyon Script (the paired word in a lockup only),
  Archivo (micro labels, nav, buttons). JetBrains Mono is kept for
  the spec tables on the deeper pages.
- A headline is a lockup: a short script line riding over a line of
  light serif caps. Keep the script to three words.
- Copy discipline on the landing page: a section gets a picture, a
  lockup of at most eight words, and at most one micro caption.
  Anything needing a paragraph goes to the page that is about it.
  Long copy that must stay becomes a `u-statement` — serif caps,
  set large — not a block of body text.
- Photos are shot on phones in real conditions. The design must
  make imperfect photography look intentional, not apologise for
  it: consistent crops, black floor behind any cover crop, never a
  frame around a photo.

# Constraints
- Mobile first. A 16:9 clip in a portrait stage crops to a slice of
  itself, so full-height stages are shorter on phones and crops are
  aimed with `focus`. Much traffic is a phone in a parking lot.
- Sticky tap-to-call on mobile.
- Images via astro:assets, AVIF with WebP fallback.
- Lighthouse performance 95+.
- Local SEO matters: Ottawa and surrounding area.

# Privacy
Never show client addresses, house numbers, or licence plates.
