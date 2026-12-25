# Shree Clinic website

The clinic's website in English, Hindi and Marathi, made with Next.js for Vercel.

## Run it

Needs Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Before putting it online, run `npm run lint`, `npm test` and `npm run build`.

## Change something

- **Clinic details and text:** edit `clinic-data.json` in the main folder, not `src/data/clinic.json`. `npm run dev` and `npm run build` copy it here, or run `npm run sync`. Commit the copied file, because Vercel uses it.
- **Page layout:** `src/app/[lang]/page.tsx`
- **Styles:** `src/app/globals.css`

## Put it on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. If the repository holds the whole clinic folder, set **Root Directory** to `10-website`.
3. Add your own web address under **Settings > Domains**, then put it in `website.url` in `clinic-data.json`, such as `https://example.com`, with no slash at the end.

After that, every push updates the site.

## Adding more later

- **Another page,** such as clinic photos: add `src/app/[lang]/photos/page.tsx`.
- **Forms or appointments:** add a server route in `src/app/api`. Keep passwords and keys in Vercel's environment variables, never in the code or `clinic-data.json`.
- **Patient records:** don't keep them in this project. They need a secure system of their own.

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
