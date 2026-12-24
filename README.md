# Shibjani Graphics Website

A responsive business website built with Next.js, React, TypeScript and Tailwind CSS.

## Run locally

1. Install Node.js 20.9 or newer and pnpm.
2. Install dependencies: `pnpm install`
3. Copy `.env.example` to `.env.local` and confirm the business contact details.
4. Start development: `pnpm dev`
5. Create a production build: `pnpm build`
6. Check TypeScript: `pnpm typecheck`

## Business details

- Public contact email: `info.shibjanigraphics@gmail.com`
- WhatsApp contact currently configured in the project: `+91 77353 32437`
- Instagram, Facebook and LinkedIn icons are displayed without links until the official URLs are supplied.

Set the `NEXT_PUBLIC_*` values in `.env.local` (and later in your hosting provider's environment settings) before launch. Never publish placeholder phone numbers, email addresses or social links.

## Before launch

- Confirm the WhatsApp number is correct and monitored.
- Replace concept portfolio cards with approved real projects, or keep the concept labels visible.
- Confirm all service descriptions, package prices and turnaround times.
- Add the final domain to `NEXT_PUBLIC_SITE_URL` after a domain is selected.
- Review the Privacy Policy and Terms pages against actual business practices.
- Test the site on mobile, tablet and desktop and run a production build.

## Authentication

This project is currently a public marketing website and does not include login, signup, a database, or an admin dashboard. Add authentication only if a protected admin/customer area is required; do not expose secret keys in `NEXT_PUBLIC_*` variables.
