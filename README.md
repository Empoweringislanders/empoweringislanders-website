# Empowering Islanders website

The website for Empowering Islanders (Buvuma District, Uganda): https://empoweringislanders.org

Built with the free [AstroWind](https://github.com/arthelokyo/astrowind) template (Astro + Tailwind CSS) and hosted on Netlify.

## Where things live

- Pages: `src/pages/` (home is `index.astro`)
- Menu and footer: `src/navigation.ts`
- Photos used on pages: `src/assets/images/photos/`
- Gallery photos: `src/assets/images/gallery/<category>/` — drop a photo into a category folder and it appears on the Gallery page
- Videos: `public/videos/`
- Partner logos: `public/partners/`
- Colors: `src/components/CustomStyles.astro`

Every change pushed to the `main` branch is published automatically by Netlify.

Contact form messages are handled by Netlify Forms (form name: `contact`).
