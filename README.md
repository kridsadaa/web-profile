# web-profile

Personal site of Kridsada Bunta, live at [kridsada-bun.com](https://kridsada-bun.com).

Built with Astro and Tailwind CSS, based on the [Starfolio](https://github.com/webrating/starfolio) template (MIT).

## Edit the content

- `src/data/resume.tsx`: profile, experience, education, skills, project cards
- `src/content/projects/*.mdx`: project pages
- `src/data/config.ts`: site URL, SEO, theme colors
- `public/projects/*.webp`: illustrations (1600 x 900)
- `public/og/*.jpg`: share images, one per project page (1200 x 630)

## Run

```
npm install
npm run dev
npm run check
npm run build
```

Vercel deploys every push to `main`.
