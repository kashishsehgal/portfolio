# Kashish Sehgal — Portfolio

A Next.js 14 (App Router) + Tailwind CSS portfolio with dark mode, markdown-driven projects and blog.

## Run it in VS Code

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit your info

- `lib/config.js` — name, tagline, email, LinkedIn, GitHub, resume path, about/education/skills, experience, certifications.
- `content/projects/*.md` — add a new file to add a new project card (image, description, tags, PDF/PPT links).
- `content/blog/*.md` — add a new file to add a new blog post, written in plain markdown.
- `public/resume/resume.pdf` — drop your resume PDF here to power the Resume section's preview and download button.
- `public/images/` — drop project images here and reference them from a project's `image` frontmatter field (e.g. `/images/my-project.jpg`).

## Dark mode

Handled by `next-themes`, toggled from the navbar (top right). Respects system preference by default.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — zero config needed.
