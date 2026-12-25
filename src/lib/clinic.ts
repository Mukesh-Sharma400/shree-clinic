import data from "@/data/clinic.json";

export const clinic = data;

export const LANGS = ["en", "hi", "mr"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { en: "English", hi: "हिन्दी", mr: "मराठी" };

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

export const pathFor = (lang: Lang) => (lang === "en" ? "/" : `/${lang}`);

// The clinic's own address if there is one, otherwise the one Vercel gives
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = data.website.url || (vercel ? `https://${vercel}` : "http://localhost:3000");

const { phone, whatsapp, address } = data.contact;
export const phoneText = `${phone.slice(0, 5)} ${phone.slice(5)}`;
export const phoneLink = `tel:+91${phone}`;
export const whatsappLink = whatsapp ? `https://wa.me/91${whatsapp}` : "";
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.en.join(", "))}`;
