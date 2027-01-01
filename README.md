# Shree Clinic

Website for **Shree Clinic**, the clinic of Dr. Rinka S. Sharma (B.A.M.S, P.G.D.E.M.S) in Koperkhairane, Navi Mumbai.

Patients can see the services, address and phone number in English, Hindi or Marathi, then call, send a WhatsApp message or get directions.

![The first screen of Shree Clinic](./thumbnail.webp)

**Live site:** [shree-clinic-rinka.vercel.app](https://shree-clinic-rinka.vercel.app)

## Features

- A page for each language: English at `/`, Hindi at `/hi` and Marathi at `/mr`
- Call and WhatsApp buttons that stay at the bottom of the screen on phones
- Laid out like the clinic's signboard, with the same logo, colours and font
- Title, description and preview image in each language, for search results and shared links
- A 404 page in all three languages

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) with React 19 and TypeScript
- Plain CSS, with Poppins via `next/font`
- Deployed on [Vercel](https://vercel.com/) with Vercel Analytics

There is no database, form or login, and no environment variables to set.

## Getting Started

**Requirements:** Node.js 24.x (see `engines` in `package.json`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                                                       |
| --------------- | ----------------------------------------------------------------- |
| `npm run dev`   | Start the development server                                      |
| `npm run build` | Create a production build                                         |
| `npm start`     | Serve the production build                                        |
| `npm run lint`  | Run ESLint                                                        |
| `npm test`      | Check translations, phone numbers and the web address              |
| `npm run sync`  | Copy the clinic's details from the main folder (see below)        |

## Project Structure

```
public/                    Preview images for shared links
scripts/sync.mjs           Copies the clinic's details into this project
src/
├── app/
│   ├── [lang]/            The page and its layout, for all three languages
│   ├── global-not-found.tsx   404 page
│   ├── globals.css        All styles
│   ├── sitemap.ts         Generates /sitemap.xml
│   └── robots.ts          Generates /robots.txt
├── components/Symbol.tsx  The heart and plus from the logo
├── data/clinic.json       Clinic details and all text
└── lib/                   Languages, links, font and colours
tests/                     Checks on the clinic's details
```

### Updating content

All the text is in **`src/data/clinic.json`**: names, phone, address, timings, services and colours, with each text in `en`, `hi` and `mr`.

That file is a copy. The original, `clinic-data.json`, is in the clinic's main folder, which isn't in this repository, and also makes the printed cards, boards and pamphlets. If you have that folder, edit the original. `npm run dev`, `npm run build` and `npm run sync` then update the copy. Without it, edit `src/data/clinic.json` directly.

The same commands also copy the site icon (`src/app/icon.svg`) and the preview images (`public/share-*.png`) from the main folder.

After a change, commit every file the copy updated, because Vercel builds from them.

## Deployment

Vercel updates the live site on every push to `main`.

- **New web address:** add it in Vercel under **Settings > Domains**, then put it in `website.url` in the clinic's details, with `https://` and no slash at the end.
- **Visitor numbers:** enable **Analytics** once in the Vercel project, then deploy again.

## Credits

Designed and developed by [Mukesh Sharma](https://mukesh-sharma.vercel.app/).
