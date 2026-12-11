# Lorem Ipsum Portfolio

A single-page portfolio built with Astro, TypeScript, semantic HTML, component-scoped CSS, and small vanilla JavaScript modules. It builds to static files and adds no UI framework or animation dependencies.

## Features

- Responsive Hero, About, Experience, Projects, Certificates, Contact, and Footer sections.
- Local Boska and Switzer variable fonts, plus the Mrs Saint Delafield signature font.
- Category filters and Load More for project cards.
- A near-fullscreen project gallery with grouped thumbnails, descriptions, keyboard navigation, and focus restoration.
- Progressive scroll reveals, a mobile menu, and reduced-motion support.
- Optional canonical and social URLs when a real HTTPS production URL is configured.

## Project structure

```text
public/
  documents/      CV files
  fonts/          local fonts and their licenses
  images/         profile, project, and certificate artwork
src/
  components/     page sections and interactions
  data/           editable portfolio content and TypeScript types
  layouts/        document shell and SEO metadata
  pages/          Astro routes
  scripts/        navigation, project interactions, and animations
  styles/         global design tokens, typography, and shared utilities
astro.config.mjs
package.json
tsconfig.json
```

## Run locally

Install dependencies once and start Astro in the background (as described in `AGENTS.md`):

```powershell
npm.cmd install
npm.cmd run dev -- --background
```

Astro serves the site at `http://localhost:4321` by default. Check, inspect, or stop the background server with:

```powershell
.\node_modules\.bin\astro.cmd dev status
.\node_modules\.bin\astro.cmd dev logs
.\node_modules\.bin\astro.cmd dev stop
```

Build the static site locally with:

```powershell
npm.cmd run build
```

The generated site is written to `dist/`.

## Edit portfolio content

Update `src/data/portfolio.ts`; the file defines the content types and the `portfolio` object used across the site.

- Replace the name, brand mark, professional title, biography, availability details, email, social links, education, skills, and work history.
- Update `profileImage`, its alt text, and `socialImage` when replacing the portrait. The site uses a WebP portrait for the page and a JPEG version for broad social-preview support. Keep image dimensions in component markup aligned with the replacement image.
- Replace `public/documents/cv-placeholder.pdf` with the owner's CV and update `cvPath`.
- Replace placeholder project covers under `public/images/projects/`, then update each project's `image` and `imageAlt` values.
- Replace generic social profile URLs with the correct public profile links. Remove entries that the owner does not want to publish.

### Add a project or gallery

Add an object to `portfolio.projects` using the existing `Project` type. The project grid and category filters are generated from this data. The first six matching projects appear initially; **Load more** reveals the remaining projects.

For a quick placeholder gallery, use the local `projectGallery(cover, title, imageCount)` helper. For finished work, replace the helper call with project-specific groups:

```ts
gallery: [
  {
    id: 'overview',
    title: 'Project Overview',
    images: [
      {
        image: '/images/projects/new-project-overview.webp',
        imageAlt: 'Overview of the new project homepage',
        title: 'Homepage',
        description: 'A short explanation of this screen.',
      },
    ],
  },
]
```

Add images to `public/images/projects/`. Each image needs a descriptive alt, title, and short description. The gallery creates its grouped thumbnail UI from this data; no component markup changes are needed. Main gallery images are requested when selected, and thumbnails use lazy loading.

### Add a certificate

Add a `Certificate` object to `portfolio.certificates` with a verified title, organization, date, image path, and descriptive alt text. Put the image in `public/images/certificates/`. Remove the sample entries before publishing if they do not represent real credentials.

## Fonts and design tokens

Global font declarations and shared color, spacing, motion, and radius tokens live in `src/styles/global.css`.

- Boska uses the local WOFF2 variable font for headings.
- Switzer uses the local WOFF2 variable font for body and UI text.
- Mrs Saint Delafield currently has a local TTF file and is used only for the Hero signature.

All font files and their license/readme files are kept under `public/fonts/`. Keep the license files if replacing or reorganizing fonts. The two WOFF2 variable fonts are preloaded; secondary font variants load when used.

## Animation system

`src/scripts/animations.ts` progressively enhances elements marked with `data-reveal` using one IntersectionObserver. It reveals each element once, supports newly displayed project cards, leaves content visible when JavaScript or IntersectionObserver is unavailable, and honors `prefers-reduced-motion`. The Hero uses a short CSS-only entrance sequence. Shared timing and easing tokens are in `global.css`.

Navigation behavior is in `src/scripts/navigation.ts`; project filters and gallery behavior are separated into `src/scripts/project-filters.ts` and `src/scripts/project-gallery.ts`. These modules initialize once and use native browser APIs without additional libraries.

## Contact form and personal configuration

The contact form validates fields in the browser but has no delivery backend. It does not send or store messages. Visitors can use the configured email link instead. Before publishing, replace `hello@example.com`, the placeholder social links, the CV, and all sample identity and portfolio content. Connect a trusted form provider or backend before describing the form as a way to submit messages.

## SEO and production URL

The site does not assume a production domain. Without a valid `PUBLIC_SITE_URL`, it omits the canonical URL and absolute Open Graph image URLs. Configure the real HTTPS origin only after it is known:

```text
PUBLIC_SITE_URL=https://your-real-domain.example
```

Set it in the build environment (for example, Vercel's project environment variables). Do not leave the example value in place. There is no sitemap currently; add one only after the production domain is configured.

## Vercel deployment

The project builds as a static Astro site and needs no Vercel adapter. When ready to deploy, import the repository and use:

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`

Set `PUBLIC_SITE_URL` to the actual HTTPS production URL in Vercel if canonical and absolute social URLs are desired. Replace placeholder content and assets before publishing. No deployment is performed from this repository automatically.
