# Krypton Web

Marketing website for [Krypton](https://github.com/APW-Labs/krypton), an Android application for storing sensitive information privately on-device.

This repository contains the responsive product website, including product features, privacy information, release notes, FAQs, download calls-to-action, and links to the Krypton source repository.

## Highlights

- Responsive layout for desktop and mobile
- Light and dark themes with browser-persisted preferences
- Scroll-aware section navigation
- Material-inspired transitions, shape changes, and ripple feedback
- Reduced-motion support for users who prefer less animation
- Print-friendly presentation

## Technology

- React 19
- Vite
- Modern CSS
- No UI framework or additional state-management dependency

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL when the server starts.

### Production build

```bash
npm run build
```

The generated production files are written to `dist/`.

To serve the production build locally:

```bash
npm run preview
```

## Download configuration

Set `DOWNLOAD_URL` in `src/content.js` to the public Play Store listing or APK download URL:

```js
export const DOWNLOAD_URL = "";
```

When no URL is configured, download links continue to point to the page’s download section.

## Theming

The selected theme is stored in browser `localStorage` under `krypton-theme`. Theme initialization is performed before React renders to reduce theme flashing on reload.

## Project structure

- `src/App.jsx` - page structure, navigation, theme state, and interactions
- `src/Phone.jsx` - illustrative Krypton phone interface
- `src/content.js` - vault, workflow, release, FAQ, and download content
- `src/icons.jsx` - inline SVG icons
- `src/theme.css` - responsive layout and visual themes
- `public/` - static public assets

## Privacy claims

The website communicates that Krypton’s app data remains on-device and that the app does not require internet permission. Those claims describe the Krypton application and should be kept consistent with the implementation and Android manifest in the [main Krypton repository](https://github.com/APW-Labs/krypton).

## Source

- Krypton application: https://github.com/APW-Labs/krypton
- This website repository: the repository containing this README

## License

No license is specified in this repository. All rights reserved unless a license is added.
