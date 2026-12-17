# Olha Yudina — Portfolio

Personal portfolio website showcasing my projects, skills, and background as a Software Engineer.

**Live:** https://portfolio-olha-yudina.vercel.app

## About

Built with Next.js and Tailwind CSS in a neo-brutalist style — bold type, thick outlines and hard shadows. The site presents my work across frontend and backend development, from a commercial website running in production to AI-powered apps and full-stack platforms.

## Features

- **Responsive design** — layout adapts from mobile to desktop
- **Featured projects** — highlighted commercial project plus a grid of personal work, with live links and GitHub repos where available
- **Contact form** — messages are sent server-side through a Next.js Route Handler and Nodemailer, so no email address is exposed in the page; includes a honeypot field against spam bots
- **Scroll-spy navigation** — the current section is highlighted in the navbar as you scroll
- **Generated Open Graph image** — link previews for social networks are rendered from code with `next/og`

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Email:** [Nodemailer](https://nodemailer.com/) (Gmail SMTP)
- **Icons:** [lucide-react](https://lucide.dev/), [react-icons](https://react-icons.github.io/react-icons/)
- **Animation:** [Motion](https://motion.dev/)
- **Hosting:** Vercel

## Deployment

Deployed on Vercel. The contact form reads its Gmail credentials from environment variables configured in the Vercel project settings.