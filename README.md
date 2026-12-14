# Sloedak

Personal portfolio site for Dakota Barber (Sloedak), Chief Marketing Officer and Lead SFX Designer at BHEART STUDIOS.

It is a single static page built with HTML, CSS, and a small amount of JavaScript. There is no build step or framework.

## Disclaimer

This website was generated with Claude's Sonnet 5.5 model. All files largely contain AI generated code that was expanded on by Dakota Barber/Sloedak. 

## Getting started

1. Put the files in one folder (see the structure below).
2. Open `index.html` in a browser.

To host it, upload the folder to any static host, such as GitHub Pages, Netlify, or your own server.

## Project structure

```
.
├── index.html
├── style.css
├── script.js
├── README.md
└── Images/
    ├── dakota_comm.png          Header logo and portrait (shown as a square)
    ├── ThooberLogo.png          Thoober project logo
    └── protocol_red_logo.svg    Protocol Red project logo
```

The image file names and the `Images/` folder must match what `index.html` expects, including capitalization.

## Page layout

- **Header:** logo, the "SLOEDAK" wordmark, a tagline, and the main navigation.
- **Main:** three outlined columns for About, Projects, and Contact. On screens 1000px wide or narrower they stack into one column.
- **Footer:** copyright line and a "Back to top" link (shown only on the stacked layout).

## Editing content

All text lives in `index.html`.

- **About:** edit the two paragraphs inside `#about`.
- **Add a project:** copy one `<li>` block inside `.project-list`, then change the image, title, and description. The first two projects have their own colors set in the stylesheet (see below). A third project will need a new `nth-child` color rule.
- **Contact:** change the email address in the `mailto:` link and in the link text.
- **Tagline:** edit or delete `<p class="tagline">` in the header.

## Customizing the look

All design tokens are at the top of `style.css`, in `:root`.

| Variable | Used for |
| --- | --- |
| `--cyan` | About column, header logo shadow, text selection |
| `--violet` | Projects column |
| `--pink` | Contact column, wordmark shadow |
| `--yellow` | Thoober accents |
| `--red` | Protocol Red accents |
| `--line` | Outline thickness |
| `--gap` | Space between boxes |
| `--text-*` | Font sizes for body, nav, titles, and tagline |

Each nav link and its column share an accent through the `Colour coding` block in `style.css`. To recolor a section, change that section's variable at the top.

The font is [Inter](https://fonts.google.com/specimen/Inter), loaded from Google Fonts in the `<head>`. If it fails to load, the page falls back to the system font.

## JavaScript features

Both features live in `script.js`, which loads in the `<head>` of `index.html`.

**Dark / light mode toggle (local code)**
- The switch in the header changes `data-theme` on `<html>` between `dark` and `light`. The light palette is the `:root[data-theme="light"]` block in `style.css`.
- The choice is saved in `localStorage`, and the saved theme is applied before the page paints, so there is no flash of the wrong colors.
- The site starts dark. To start from the visitor's system setting instead, set `FOLLOW_SYSTEM = true` in `script.js`.
- The toggle is hidden until the script runs, so visitors without JavaScript don't see a button that does nothing.

**Scroll reveal ([ScrollReveal](https://scrollrevealjs.org) 4.0.9, third-party)**
- Loaded from the cdnjs CDN with a pinned version in the `<head>` of `index.html`.
- Elements marked `data-reveal="column"`, `"project"`, or `"footer"` fade and slide in as they scroll into view. The reveal settings are in `initScrollReveal()` in `script.js`.
- If the library fails to load, or the visitor prefers reduced motion, everything just stays visible.
- ScrollReveal is licensed GPL-3.0 for open source and non-commercial use. A commercial site needs a [commercial license](https://scrollrevealjs.org).

**How they work together**
- The toggle only changes one attribute on `<html>`. ScrollReveal only changes inline opacity and transform on the `data-reveal` elements. They never touch the same properties.
- Each feature starts in its own `try/catch`, so one failing doesn't stop the other.
- Only elements with no CSS transforms or transitions of their own are revealed, so ScrollReveal's inline styles never override hover effects.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and sections labelled by their headings.
- A "Skip to main content" link as the first focusable element.
- A single `<h1>`, with `<h2>` for sections and `<h3>` for projects.
- White text on black (21:1 contrast). Every accent color has at least 6:1 contrast against black.
- Visible focus outlines on all links, with an alternate outline on filled areas.
- Nav links are at least 44px tall, and the email and back-to-top links have padded tap areas.
- Text sizes combine `rem` and viewport units, so browser text zoom still works. The layout reflows down to 320px wide without sideways scrolling.
- Animations are limited to a short page-load wipe, scroll-reveal fades, and small hover movements. All are turned off when the visitor has "reduce motion" enabled, and nothing flashes.
- Color is never the only signal. Hover and focus also change fills and outlines.
- Windows High Contrast (forced colors) mode uses underlines and system outlines in place of the fill effects.
- Project logos use empty `alt=""` because the project title sits next to them. Add descriptive alt text if a logo carries information the title does not.

## Browser support

Works in current versions of Chrome, Edge, Firefox, and Safari. The wordmark's hover effect uses `:has()`. In browsers without it, the page still works and only that effect is missing.

## Notes

- The About text currently reads "co-find a business/game studio", which should probably be "co-found".
- The Thoober and Protocol Red colors are placeholders. Change `--yellow` and `--red` to match each game's branding.

## Credits

Design and content by Dakota Barber (Sloedak). Typeface: Inter by Rasmus Andersson, via Google Fonts.