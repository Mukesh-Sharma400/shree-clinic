import Link from "next/link";
import { notFound } from "next/navigation";
import Symbol from "@/components/Symbol";
import {
  clinic,
  isLang,
  LANG_NAMES,
  LANGS,
  mapLink,
  pathFor,
  phoneLink,
  phoneText,
  SITE_URL,
  whatsappLink,
} from "@/lib/clinic";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { doctor, contact, services, text } = clinic;
  const words = clinic.website.text;
  const name = clinic.clinic.name[lang];
  const callLabel = contact.whatsapp === contact.phone ? text.call_whatsapp : text.call;

  // Tells search engines what and where the clinic is
  const facts = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name,
    url: new URL(pathFor(lang), SITE_URL).href,
    telephone: `+91${contact.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.en[0],
      addressLocality: contact.address.en[1],
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replace(/</g, "\\u003c") }}
      />
      <header>
        <div className="sign">
          <div className="back">
            <Symbol soft />
          </div>
          <nav aria-label={words.language[lang]}>
            <ul className="langs">
              {LANGS.map((code) => (
                <li key={code}>
                  <Link href={pathFor(code)} lang={code} hrefLang={code} aria-current={code === lang ? "page" : undefined}>
                    {LANG_NAMES[code]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="name">
            <Symbol />
            <div>
              <h1>{name}</h1>
              <p>{text.headline[lang]}</p>
            </div>
          </div>
        </div>
        <div className="band">
          <div>
            <h2>{doctor.name[lang]}</h2>
            <p>{doctor.qualifications[lang]}</p>
            {doctor.designation[lang] && <p>{doctor.designation[lang]}</p>}
            {doctor.registration_no && (
              <p>
                {text.reg_no[lang]}: {doctor.registration_no}
              </p>
            )}
          </div>
          <div>
            <span className="label">{callLabel[lang]}</span>
            <a className="phone" href={phoneLink}>
              {phoneText}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="services">
          <h2>{text.services_title[lang]}</h2>
          <ul>
            {services.map((service) => (
              <li key={service.en}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M7 1h6v6h6v6h-6v6H7v-6H1V7h6z" />
                </svg>
                <span>{service[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="visit">
          <h2>{words.visit[lang]}</h2>
          <div className="facts">
            <div>
              <h3>{words.address[lang]}</h3>
              <p>
                {contact.address[lang].map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>
            <div>
              <h3>{words.timings[lang]}</h3>
              <p>{contact.timings[lang] || words.ask_timings[lang]}</p>
            </div>
            {contact.email && (
              <div>
                <h3>{words.email[lang]}</h3>
                <p>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </div>
            )}
          </div>
          <div className="buttons">
            <a className="button main twin" href={phoneLink}>
              {text.call[lang]}
            </a>
            {whatsappLink && (
              <a className="button twin" href={whatsappLink}>
                {words.whatsapp[lang]}
              </a>
            )}
            <a className="button" href={mapLink}>
              {words.directions[lang]}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>{words.emergency[lang]}</p>
        <p>
          {words.made_by[lang]} <a href="https://mukesh-sharma.vercel.app/">Mukesh Sharma</a>
        </p>
      </footer>

      {/* Stays at the bottom of the screen on phones */}
      <div className="bar">
        <a className="button main" href={phoneLink}>
          {words.call_short[lang]}
        </a>
        {whatsappLink && (
          <a className="button" href={whatsappLink}>
            {words.whatsapp[lang]}
          </a>
        )}
      </div>
    </>
  );
}
