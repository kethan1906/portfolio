# Srinikethan's portfolio

A developer portfolio set in a block world. Visitors walk a character around a floating island, or use the bar at the bottom of the screen to jump to a section.

Built with React, TypeScript, Tailwind CSS, three.js and Vite. All block art is drawn in code, so there are no third-party game assets.

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check and production build in dist/
npm run preview    # look at the production build
```

## Change the content

Every word on the site lives in `src/content`. You do not need to touch a component.

| To change | Edit |
| --- | --- |
| Name, introduction, links, email, coding profiles | `src/content/profile.ts` |
| Projects | `src/content/projects.ts` |
| Hackathons, certificates, awards | `src/content/achievements.ts` |
| Core skills and what is being learned | `src/content/skills.ts` |
| Internships and jobs | `src/content/experience.ts` |

`npm run dev` shows changes as you save. `npm run build` stops with a clear message if a field is missing.

### Add an achievement

1. Save the picture for the page as `public/images/achievements/my-event.webp` (JPEG and PNG work too).
2. Copy an entry in `achievements.ts`, change the text and set `picture`. Add `photo` if you want a "View photo" button that opens a real photo.
3. The page opens on hackathons, and every other category gets its own button by itself. To frame a new certificate, save it in `studio/source`, add a `renderFramed` line in `studio/render.py` and run that script (see Block pictures).

### Add a project

1. Put screenshots in `public/images/projects/my-project/`.
2. Copy an entry in `projects.ts` and change the `slug`. Its link becomes `#project-my-project`.
3. Pick a `build` from the list in `src/content/builds.ts`, or draw a new one (see below).

Write what you did yourself in `contribution`. Until then the project shows a "To add" box.

### Before you share the site

Missing information shows as a dashed "To add" box. Fill it in, or set `showPlaceholders` to `false` in `profile.ts` to hide every box and the empty experience section.

## Music

The background tune is original and written in `src/music.ts`, so no licence is needed. It starts at a visitor's first click, because browsers block sound before that, and the bar at the bottom turns it off.

## Block pictures

`src/voxel` holds the block engine: `builds.ts` (buildings), `character.ts` (people) and `world.ts` (the island). To change the walking character, edit `EXPLORER` in `character.ts`.

After changing a build or a character, refresh the still pictures:

```bash
npm run dev
pip install playwright pillow
python studio/render.py            # all pictures, or name some: python studio/render.py fraudlens
```

## Deploy

The build is a plain static site, so any static host works.

**Vercel:** import the repository. Vercel detects Vite. Add the environment variable `VITE_SITE_URL` with your address, for example `https://example.vercel.app`, so link previews show the picture. For your own domain, open Settings, then Domains.

**Render:** choose New, then Static Site. Build command `npm ci && npm run build`, publish directory `dist`, and the same `VITE_SITE_URL` variable.

There is no contact form because there is no backend to receive it. Visitors reach you through email, phone, LinkedIn and GitHub.

Not affiliated with Mojang or Microsoft.
