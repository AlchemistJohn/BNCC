# BNCC Credit Restoration Landing Page

A responsive landing page for **BNCC Inc Consulting**, focused on credit restoration and financial guidance. The hero combines accessible HTML content with a transparent Blender animation that plays across the lower viewport.

## Features

- Responsive desktop and mobile layouts
- Near-black BNCC hero design with centered messaging and CTA
- Transparent six-second Blender animation
- VP9 alpha video for Chromium and Firefox-compatible browsers
- HEVC alpha video for Safari
- Transparent WebP poster for loading and playback fallback
- Reduced-motion support
- Accessible pause and resume control
- Keyboard-accessible navigation and calls to action
- No framework or build process required

## Project structure

```text
bncc/
|-- assets/
|   `-- media/
|       |-- bncc-hero-alpha.mov
|       |-- bncc-hero-alpha.webm
|       |-- bncc-hero-poster.webp
|       `-- site-3d-animation.mp4
|-- index.html
|-- script.js
|-- styles.css
`-- README.md
```

## Run locally

The project is a static website and can be opened directly or served through any local web server.

Using PHP:

```bash
php -S 127.0.0.1:4173
```

Then open `http://127.0.0.1:4173` in a browser.

## Deployment

The site can be deployed directly to Vercel.

Use these project settings:

- **Framework preset:** Other
- **Root directory:** `./`
- **Build command:** Leave empty
- **Output directory:** Leave empty
- **Environment variables:** None required

Every push to the connected `main` branch will trigger a new deployment.

## Animation delivery

The hero declares the HEVC alpha source first for Safari and the VP9 alpha source for other supporting browsers. The transparent WebP poster remains available while the video loads, when playback fails, and when reduced motion is preferred.

```html
<video muted loop playsinline poster="assets/media/bncc-hero-poster.webp">
  <source src="assets/media/bncc-hero-alpha.mov" type='video/quicktime; codecs="hvc1"'>
  <source src="assets/media/bncc-hero-alpha.webm" type='video/webm; codecs="vp9"'>
</video>
```

## Accessibility

- Headline, description, and CTA remain real HTML content.
- The decorative animation is hidden from assistive technology.
- Visitors can pause and resume the loop.
- `prefers-reduced-motion` suppresses autoplay and displays the poster.
- Interactive controls include visible keyboard focus states and accessible labels.

## Repository

[github.com/AlchemistJohn/BNCC](https://github.com/AlchemistJohn/BNCC)
