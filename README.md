# Miten Patel: portfolio

My personal site: AI and full-stack work, project pages, resume, certificates, articles and a contact form.

[![Portfolio homepage in the light theme, and a project page on a phone in the dark theme](docs/cover.png)](https://my-portfolio-two-tawny-14.vercel.app)

**Live:** https://my-portfolio-two-tawny-14.vercel.app

## Built with

- Next.js 14 (App Router), React 18 and TypeScript
- Tailwind CSS and Framer Motion, with a light and a dark theme
- MongoDB (Mongoose) and Nodemailer for the contact form
- Vercel for hosting and analytics

## Run locally

Use Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Every page works without any setup. Only sending the contact form needs these values in `.env.local`:

| Variable | What it is |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `EMAIL_USER` | Mailbox that sends and receives the messages |
| `EMAIL_PASS` | App password for that mailbox |
| `EMAIL_HOST`, `EMAIL_PORT` | Optional. Default: `smtp.gmail.com` and `587` |

## Update the content

All text lives in `src/data`, so most changes need no component edits.

| File | What it holds |
|---|---|
| `site.ts` | Name, site address, contact details and social links |
| `about.ts` | Hero introduction and about text |
| `projects.ts` | Project cards and their detail pages |
| `experience.ts` | Jobs, education, certifications and articles |
| `skills.ts`, `tools.ts` | Skills and the tech grid |

The resume is `public/Miten_Resume.pdf`. Replace the file and keep the name.

## Contact form

Messages go only to the site owner, as plain text. The API checks and limits every field, ignores bots through a hidden field, and allows three messages per sender per hour.

## Check before deploying

```bash
npm run lint
npm run build
```
