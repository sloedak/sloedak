# Accessibility

This document describes how the Sloedak site is built to be accessible, how to check it, and what to keep in mind when you change it.

## Statement

The site is designed to meet [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level AA. It has not yet had a formal audit or testing with assistive technology, so treat this as a design target, not a certification. The checklist below shows how to verify it.

If you run into a barrier, email **dakotajbarber@gmail.com** with the page, your browser, and any assistive technology you use. Reports are welcome.

## What's built in

### Structure and navigation
- Landmarks: `header`, `nav` (labelled "Primary"), `main`, and `footer`.
- One `<h1>` (the site name), `<h2>` for About, Projects, and Contact, and `<h3>` for each project. No heading levels are skipped.
- Each section is labelled by its own heading with `aria-labelledby`, so screen readers announce it as a named region.
- A "Skip to main content" link is the first focusable element. It appears on screen when focused.
- Projects and nav items are real lists (`<ul>`). I left off `role="list"` because the W3C validator flags it as redundant. The one trade-off is that Safari with VoiceOver may not announce them as lists, since the CSS removes the bullets. Other browsers and screen readers keep the list semantics.
- A "Back to top" link appears on the stacked (narrow) layout.
- The page language is set with `lang="en"`.

### Keyboard use
- Every interactive element is a real link, so it works with Tab, Shift+Tab, and Enter with no extra scripting.
- Focus is shown with a 3px white outline. On filled areas, such as hovered nav links and the skip link, the outline turns black so it stays visible.
- The focus order matches the visual order: skip link, logo, nav links, email, back to top.
- No keyboard traps, no hover-only content, and no custom widgets.

### Color and contrast
White text on black is the default. The accent colors are used for outlines, titles, and fills, with black text on top when filled.

| Color | Hex | Contrast on black |
| --- | --- | --- |
| White | `#ffffff` | 21.0:1 |
| Cyan | `#3de8f0` | 14.0:1 |
| Violet | `#b794ff` | 8.7:1 |
| Pink | `#ff5caa` | 7.4:1 |
| Yellow | `#ffd60a` | 14.9:1 |
| Red | `#ff4a3d` | 6.3:1 |

These ratios are for the accent against black, which is also the ratio for black text on an accent fill. WCAG AA requires 4.5:1 for normal text and 3:1 for large text and interface outlines.

Color is never the only signal. Hover, focus, and "current section" states also change fill and outline shape.

### Text and layout
- Font sizes mix `rem` with viewport units, so browser text zoom and larger default font sizes still enlarge text.
- The layout reflows to a single column at 1000px and below, and is designed to hold at 320px wide (400% zoom on a 1280px screen) without two-directional scrolling.
- Body text lines are capped at 65 characters.
- Body line height is 1.55.
- Nav links are at least 44px tall. The email and "Back to top" links have padded tap areas.

### Motion
- The page has a short load animation (the header wipes in), scroll-reveal fades for the columns, projects, and footer, and small hover tilts.
- All of these are switched off for visitors who set "reduce motion" in their system. Transitions are removed too, and smooth scrolling is turned off.
- Nothing flashes or blinks. The wordmark's color shadow changes steadily on hover and does not flicker.
- Animations use `backwards` fill mode, so no clipping lingers after they finish and focus outlines are never cut off.

### Images
- The header logo is a link, so its alt text, "Sloedak home", describes where the link goes.
- Project logos use an empty `alt=""` because the project title is right beside them and would otherwise be read twice.
- All images have `width` and `height` set to avoid layout shift.

### Theme toggle
- The dark / light switch is a native `<button>` with `role="switch"` and `aria-checked`. Screen readers announce it as "Dark mode, switch, on" or "off". Space and Enter both work.
- It is 44px tall, has a visible focus outline, and shows the mode with both position (the fill slides) and icons, not color alone.
- It stays hidden until JavaScript runs, so there's never a button that does nothing.
- The light theme keeps contrast high. Black on white is 21:1, and each accent is darkened to at least 5:1 on white: cyan `#00727c` 5.7, violet `#6b3fd4` 6.4, pink `#c2185b` 5.9, yellow `#8a6500` 5.3, red `#c62828` 5.6.
- The choice is saved in `localStorage`, and the page cross-fades between themes only when the visitor hasn't asked for reduced motion.

### Scroll reveal
- ScrollReveal normally hides content with `visibility: hidden`, which removes it from screen readers and the Tab order until it scrolls into view. The stylesheet overrides this so everything stays reachable, and only the opacity fades.
- With "reduce motion" on, ScrollReveal doesn't run at all and nothing is hidden.
- If the library is blocked or offline, a guard in `script.js` makes the content visible.
- When printing, everything is shown.

### Forced colors (Windows High Contrast)
- Colored fills and shadows are replaced by the system palette.
- Hovered and focused nav links and the targeted section title are underlined so the state is still visible.

## Testing checklist

Run through this after any change.

**Keyboard**
- [ ] Press Tab from the top of the page. The skip link appears first.
- [ ] Activating the skip link moves you to the main content.
- [ ] Every link can be reached and has a clearly visible focus outline.
- [ ] Nothing can be reached by mouse that cannot be reached by keyboard.

**Screen reader** (VoiceOver on macOS and iOS, NVDA on Windows, TalkBack on Android)
- [ ] Landmarks and headings list correctly (use the rotor or headings list).
- [ ] Nav is announced as "Primary" navigation, with three items.
- [ ] The projects list announces "list, 2 items" (Safari with VoiceOver may skip this; see Structure and navigation).
- [ ] The header logo link reads as "Sloedak home".
- [ ] The email link reads clearly as a link.

**Zoom and reflow**
- [ ] Zoom the browser to 200% and 400%. Nothing is cut off, and there is no sideways scrolling.
- [ ] Increase the browser's default font size. Text grows and nothing overlaps.
- [ ] Check a 320px-wide window.

**Preferences**
- [ ] Tab to the dark / light switch and flip it with Space or Enter. The theme changes, the state is announced, and the focus outline stays visible.
- [ ] Reload the page. The chosen theme is remembered with no flash of the other one.
- [ ] Check contrast and focus rings in both themes.
- [ ] Block the ScrollReveal CDN (or go offline). All content is still visible.
- [ ] Turn on "reduce motion" in your system. The load animation does not play, and hover tilts stay still.
- [ ] Try Windows High Contrast or forced colors. All text is readable and states are visible.

**Automated tools** (these catch only some problems, so use them as a supplement)
- [ ] Run [axe DevTools](https://www.deque.com/axe/) or Lighthouse's accessibility audit.
- [ ] Validate the HTML with the [W3C validator](https://validator.w3.org/).

## When you edit the site

**Adding content**
- Keep heading levels in order. Don't pick a heading level for its size, since styling is done in CSS.
- Give every new image an `alt`. Use `alt=""` only if the image is purely decorative or its meaning is already in nearby text.
- Link text should make sense on its own. Avoid "click here".
- If you add a new section, give it an `id`, label it with `aria-labelledby`, and add it to the nav.

**Changing colors**
- Check any new color against black with a contrast checker. Aim for 4.5:1 or better for text, and 3:1 or better for outlines and borders.
- Don't use color alone to show state or meaning.

**Changing animation**
- Keep new animations inside the `prefers-reduced-motion: no-preference` block in `style.css`.
- Do not add anything that flashes more than three times in one second.
- Keep fill mode on `backwards`, not `both`, for wipe animations. Otherwise a lingering `clip-path` can cut off focus outlines.

**Changing layout**
- Don't set fixed pixel font sizes. Keep using `rem` or the `--text-*` variables.
- Keep interactive targets at least 44px tall.
- Re-check reflow at 320px wide.

## Known limitations

- The site has not been tested with real assistive technology or by users with disabilities. The checklist above is the place to start.
- The wordmark's hover effect uses `:has()`. In browsers without it the effect doesn't appear, with no other loss.
- The logo and project images are placeholders in the design. Replace `alt` text if they come to carry information.
- The "Back to top" link only appears on the stacked layout, so on wide screens, where the page is short, there is no link.
- Contact is by email only. There is no form, so there are no form-accessibility concerns today. If you add one, give every field a visible `<label>` and make errors clear and tied to their fields.

## Resources

- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- [MDN accessibility guide](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility)
- [The A11y Project checklist](https://www.a11yproject.com/checklist/)