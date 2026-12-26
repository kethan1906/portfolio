# Srinikethan's portfolio

Live at <https://srinikethan.onrender.com>.

Every project has its own colour. Its block on the front page grows into a full page with the problem, how it works, what was hard and what it cannot do yet.

Built with React, TypeScript, plain CSS and Vite.

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check and production build in dist/
npm run preview    # look at the production build
```

## Change the content

Every word on the site lives in `src/content`.

| To change | Edit |
| --- | --- |
| Name, introduction, links, email | `src/content/profile.ts` |
| Projects and their colours | `src/content/projects.ts` |
| The hackathon win and certificates | `src/content/achievements.ts` |
| Skills | `src/content/skills.ts`, icons in `public/images/skills` |
| Internships and jobs | `src/content/experience.ts` |

The experience section appears once it has an entry. `npm run build` stops with a clear message if a field is missing.

### Add a project

1. Put screenshots in `public/images/projects/my-project/`.
2. Copy an entry in `projects.ts` and change the `slug`. Its link becomes `#project-my-project`.
3. Choose a `color`, set `ink` to `light` or `dark` so the text is easy to read on it, and pick a `size`: `full`, `half` or `third` of a row.

Write what you did yourself in `contribution`, and the project page gains a "My part" section.

Most skill icons come from [Devicon](https://devicon.dev) (MIT licence).

## Deploy

The build is a plain static site, so any static host works. On Render: New, then Static Site, build command `npm ci && npm run build`, publish directory `dist`. Set the environment variable `VITE_SITE_URL` to the site's address so link previews show the picture.
