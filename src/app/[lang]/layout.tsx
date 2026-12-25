import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { clinic, isLang, LANGS, pathFor, phoneText, SITE_URL } from "@/lib/clinic";
import "../globals.css";

const poppins = Poppins({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap" });

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: clinic.theme.baby_blue };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const doctor = clinic.doctor.name[lang];
  const title = `${clinic.clinic.name[lang]} | ${doctor}, ${clinic.contact.address[lang][1]}`;
  const description = `${clinic.website.text.intro[lang]} ${doctor}, ${clinic.doctor.qualifications[lang]}. ${phoneText}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Mukesh Sharma", url: "https://mukesh-sharma.vercel.app/" }],
    alternates: {
      canonical: pathFor(lang),
      languages: { ...Object.fromEntries(LANGS.map((code) => [code, pathFor(code)])), "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: pathFor(lang),
      siteName: clinic.clinic.name[lang],
      title,
      description,
      images: [{ url: `/share-${lang}.png`, width: 1640, height: 624, alt: clinic.clinic.name[lang] }],
    },
  };
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { theme } = clinic;
  const colours = {
    "--blue": theme.baby_blue,
    "--pale": theme.pale_blue,
    "--deep": theme.deep_blue,
    "--ink": theme.ink,
    "--red": theme.red,
    "--white": theme.white,
  } as CSSProperties;
  return (
    <html lang={lang} className={poppins.className} style={colours}>
      <body>{children}</body>
    </html>
  );
}
