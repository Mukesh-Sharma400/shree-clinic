import type { Metadata } from "next";
import Symbol from "@/components/Symbol";
import { clinic, LANGS, pathFor, phoneLink, phoneText } from "@/lib/clinic";
import { look } from "@/lib/look";
import "./globals.css";

const { not_found, go_home } = clinic.website.text;

export const metadata: Metadata = { title: `${not_found.en} | ${clinic.clinic.name.en}` };

// A wrong address doesn't tell us the visitor's language, so this page uses all three
export default function NotFound() {
  return (
    <html lang="en" {...look}>
      <body>
        <header className="sign">
          <div className="back">
            <Symbol soft />
          </div>
          <div className="name">
            <Symbol />
            <div>
              <h1>{clinic.clinic.name.en}</h1>
              <p lang="mr">{clinic.clinic.name.mr}</p>
            </div>
          </div>
        </header>
        <main>
          <section className="lost">
            {LANGS.map((lang) => (
              <div key={lang} lang={lang}>
                <h2>{not_found[lang]}</h2>
                {/* A full page load, because this page is outside the main layout */}
                <a className="button" href={pathFor(lang)}>
                  {go_home[lang]}
                </a>
              </div>
            ))}
          </section>
        </main>
        <footer>
          <p>
            {clinic.text.call.en}: <a href={phoneLink}>{phoneText}</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
