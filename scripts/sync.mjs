// Copies the clinic's details, icon and share images from the main folder.
// On Vercel that folder isn't there, so the copies saved in this project are used.
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = join(dirname(fileURLToPath(import.meta.url)), "..");
const main = join(app, "..");
const details = join(main, "clinic-data.json");

if (existsSync(details)) {
  JSON.parse(readFileSync(details, "utf8")); // stop here if the file has a mistake
  const files = [
    ["clinic-data.json", "src/data/clinic.json"],
    ["01-branding/name-and-logo/symbol-small.svg", "src/app/icon.svg"],
    ["02-socials/facebook-cover-english.png", "public/share-en.png"],
    ["02-socials/facebook-cover-hindi.png", "public/share-hi.png"],
    ["02-socials/facebook-cover-marathi.png", "public/share-mr.png"],
  ];
  for (const [from, to] of files) copyFileSync(join(main, from), join(app, to));
  console.log("Clinic details copied from clinic-data.json");
} else {
  console.log("Using the clinic details saved in src/data/clinic.json");
}
