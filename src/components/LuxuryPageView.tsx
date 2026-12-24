import Image from "next/image";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "@/content/types";
import { getPage, trail } from "@/content/registry";
import { getImage } from "@/content/images";
import { stripLinks } from "@/content/inline-links";
import { ENCLOSED, luxuryExtras } from "@/content/heavy/luxury";
import { pageSchema } from "@/lib/schema";
import { CONTACT, whatsappHref } from "@/config/contact";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "./JsonLd";
import { RichText } from "./RichText";
import { WhatsAppIcon } from "./Icons";
import { LuxuryRecoveryForm } from "./LuxuryRecoveryForm";
import "@/app/lux.css";

const href = (path: string) => `/${path}`;
type Table = { h: string; head: string[]; rows: string[][] };

function TableBlock({ table, id }: { table: Table; id: string }) {
  return (
    <section className="lux-sec lux-sec--ink" aria-labelledby={id}>
      <div className="wrap">
        <h2 id={id} className="lux-h2">{table.h}</h2>
        <div className="lux-table" tabIndex={0} role="region" aria-labelledby={id}>
          <table>
            <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r[0]}>{r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** WhatsApp button; data-wa-heavy lets the mobile sticky bar reuse this page's message. */
function WhatsAppButton({ text, label, numberLabel }: { text: string; label: string; numberLabel: string }) {
  return (
    <div className="lux-wa">
      <a href={whatsappHref(text)} data-wa-heavy="luxury" className="btn btn--lg cta cta--whatsapp" target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="cta__icon" />
        <span>{label}</span>
      </a>
      <span className="lux-wa__num">{numberLabel} <bdi dir="ltr">{CONTACT.whatsappDisplay}</bdi></span>
    </div>
  );
}

/**
 * Premium layout for the luxury & exotic car recovery pages (variant "prestige"). Same data, schema, metadata and
 * sitemap path as every registry page; only the presentation and the enquiry form differ. All content is server-rendered.
 */
export async function LuxuryPageView({ page, locale }: { page: ServicePage; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "lux" });
  const s = await getTranslations({ locale, namespace: "svc" });
  const all = await getMessages({ locale });
  const c = page.copy[locale];
  const crumbs = trail(page);
  const hero = getImage(page.path);
  const extra = luxuryExtras[page.path]?.[locale];
  const isMain = page.path !== ENCLOSED;
  const related = page.related.map(getPage).filter((p): p is ServicePage => Boolean(p));
  const wa = t("wa", { topic: c.h1 });
  const trust = (["one", "two", "three"] as const).map((k) => t(`trust.${k}`));
  const methods = ["half_down", "full_down", "enclosed"] as const;
  const methodHref: Record<(typeof methods)[number], string> = { half_down: "#lx-s1", full_down: "#lx-s2", enclosed: href(ENCLOSED) };

  return (
    <>
      <JsonLd data={pageSchema(page, locale)} />
      <Header locale={locale} quoteHref="#quote" switchHref={href(page.path)} />
      <main id="main" className="lux">
        <section className="lux-hero" aria-labelledby="svc-h1">
          <div className="wrap lux-hero__grid">
            <div className="lux-hero__copy">
              <nav aria-label={s("breadcrumb")} className="crumbs">
                <ol>
                  <li><Link href="/">{s("home")}</Link></li>
                  {crumbs.map((p, i) => (
                    <li key={p.path}>{i === crumbs.length - 1 ? <span aria-current="page">{p.copy[locale].nav}</span> : <Link href={href(p.path)}>{p.copy[locale].nav}</Link>}</li>
                  ))}
                </ol>
              </nav>
              <p className="lux-eyebrow">{c.eyebrow}</p>
              <h1 id="svc-h1">{c.h1}</h1>
              <p className="lux-hero__sub">{c.summary}</p>
              <div className="lux-hero__actions">
                <a href="#quote" className="btn btn--lg lux-btn">{t("cta")}</a>
                <WhatsAppButton text={wa} label={t("whatsappCta")} numberLabel={t("whatsappNumber")} />
              </div>
              <ul className="lux-trust">{trust.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            {hero && isMain ? (
              <figure className="lux-hero__media">
                <Image src={hero.src} alt={hero.alt[locale]} width={hero.width} height={hero.height} priority fetchPriority="high" sizes="(min-width: 960px) 520px, 100vw" style={{ objectPosition: hero.focus ?? "50% 50%" }} />
                <figcaption>{t("photoCaption")}</figcaption>
              </figure>
            ) : (
              <aside className="lux-hero__panel" aria-label={t("methodsTitle")}>
                {methods.map((m) => (
                  <p key={m} className={m === "enclosed" && !isMain ? "is-on" : undefined}><b>{t(`methodNames.${m}`)}</b><span>{t(`methodLines.${m}`)}</span></p>
                ))}
              </aside>
            )}
          </div>
        </section>

        <section className="lux-sec lux-answer" aria-labelledby="answer-h">
          <div className="wrap">
            <h2 id="answer-h" className="lux-label">{s("answerLabel")}</h2>
            <p>{c.answer}</p>
            <p className="lux-answer__note">{t("notice")}</p>
          </div>
        </section>

        {isMain && (
          <section className="lux-sec lux-sec--ink" aria-labelledby="methods-h">
            <div className="wrap">
              <p className="lux-eyebrow">{t("methodsEyebrow")}</p>
              <h2 id="methods-h" className="lux-h2">{t("methodsTitle")}</h2>
              <ul className="lux-methods">
                {methods.map((m, i) => (
                  <li key={m} className="lux-method">
                    <span className="lux-method__n" aria-hidden="true">0{i + 1}</span>
                    <h3>{t(`methodNames.${m}`)}</h3>
                    <p>{t(`methodLines.${m}`)}</p>
                    {m === "enclosed" ? <Link href={methodHref[m]} className="lux-link">{t("readMore")} <span className="arrow" aria-hidden="true">→</span></Link> : <a href={methodHref[m]} className="lux-link">{t("readMore")} <span className="arrow" aria-hidden="true">→</span></a>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {c.table && <TableBlock table={c.table} id="table-h" />}

        {c.sections.map((sec, i) => (
          <div key={sec.h} style={{ display: "contents" }}>
            <section id={`lx-s${i}`} className={`lux-sec ${i % 2 ? "lux-sec--soft" : "lux-sec--paper"}`} aria-labelledby={`s${i}-h`}>
              <div className="wrap lux-prose">
                <h2 id={`s${i}-h`} className="lux-h2">{sec.h}</h2>
                <div className="lux-prose__body">
                  {sec.p.map((para) => <p key={stripLinks(para)}><RichText text={para} /></p>)}
                  {sec.list && <ul className="lux-ticks">{sec.list.map((li) => <li key={stripLinks(li)}><RichText text={li} /></li>)}</ul>}
                </div>
              </div>
            </section>
            {c.tables?.filter((x) => x.after === i).map((x, k) => <TableBlock key={x.h} table={x} id={`table-${i}-${k}-h`} />)}
            {i === 3 && extra?.vehicles && (
              <section className="lux-sec lux-sec--ink" aria-labelledby="veh-h">
                <div className="wrap">
                  <h2 id="veh-h" className="lux-h2">{extra.vehicles.h}</h2>
                  <p className="lux-lede">{extra.vehicles.intro}</p>
                  <ul className="lux-vehicles">
                    {extra.vehicles.groups.map((g) => (
                      <li key={g.name}>
                        <h3>{g.name}</h3>
                        <ul className="lux-makes">{g.makes.map((m) => <li key={m}>{m}</li>)}</ul>
                        <p>{g.note}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="lux-caveat">{extra.vehicles.caveat}</p>
                </div>
              </section>
            )}
          </div>
        ))}

        {extra && (
          <section className="lux-sec lux-sec--ink" aria-labelledby="steps-h">
            <div className="wrap">
              <h2 id="steps-h" className="lux-h2">{extra.steps.h}</h2>
              <ol className="lux-steps">
                {extra.steps.items.map((st) => <li key={st.t}><h3>{st.t}</h3><p>{st.d}</p></li>)}
              </ol>
            </div>
          </section>
        )}

        {extra?.coverage && (
          <section className="lux-sec lux-sec--paper" aria-labelledby="cov-h">
            <div className="wrap">
              <h2 id="cov-h" className="lux-h2">{extra.coverage.h}</h2>
              <p className="lux-lede">{extra.coverage.intro}</p>
              <ul className="lux-cities">
                {extra.coverage.cities.map((city) => (
                  <li key={city.name}>
                    <h3>{city.name}</h3>
                    <p>{city.note}</p>
                    {city.href && <Link href={href(city.href)} className="lux-link">{t("coverageMore")} <span className="arrow" aria-hidden="true">→</span></Link>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {c.checklist && (
          <section className="lux-sec lux-sec--ink" aria-labelledby="check-h">
            <div className="wrap lux-prose">
              <h2 id="check-h" className="lux-h2">{c.checklist.h}</h2>
              <div className="lux-prose__body">
                <ul className="lux-ticks">{c.checklist.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <a href="#quote" className="btn btn--lg lux-btn">{t("cta")}</a>
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="lux-sec lux-sec--soft" aria-labelledby="rel-h">
            <div className="wrap">
              <p className="lux-eyebrow">{s("relatedEyebrow")}</p>
              <h2 id="rel-h" className="lux-h2">{s("related")}</h2>
              <ul className="lux-related">
                {related.map((r) => (
                  <li key={r.path}>
                    <h3><Link href={href(r.path)}>{r.copy[locale].nav}</Link></h3>
                    <p>{r.copy[locale].summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="lux-sec lux-sec--paper" aria-labelledby="faq-h">
          <div className="wrap faq lux-faq">
            <div>
              <p className="lux-eyebrow">{s("faqEyebrow")}</p>
              <h2 id="faq-h" className="lux-h2">{s("faqTitle")}</h2>
            </div>
            <div className="faq__list">
              {c.faqs.map((f) => (
                <details key={f.q} name="faq">
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="lux-sec lux-quote" aria-labelledby="quote-h">
          <div className="wrap lux-quote__grid">
            <div className="lux-quote__intro">
              <p className="lux-eyebrow">{t("quoteEyebrow")}</p>
              <h2 id="quote-h" className="lux-h2">{t("quoteTitle")}</h2>
              <p className="lux-lede">{t("quoteText")}</p>
              <p className="lux-caveat">{t("quoteNotice")}</p>
              <WhatsAppButton text={wa} label={t("whatsappCta")} numberLabel={t("whatsappNumber")} />
            </div>
            <NextIntlClientProvider locale={locale} messages={{ lux: { form: (all.lux as Record<string, unknown>).form } } as never}>
              <LuxuryRecoveryForm locale={locale} defaultMethod={isMain ? undefined : "enclosed"} />
            </NextIntlClientProvider>
          </div>
        </section>
        <p className="wrap svc-reviewed lux-reviewed">{s("reviewed")}: <time dateTime={page.updated}>{page.updated}</time></p>
      </main>
      <Footer locale={locale} switchHref={href(page.path)} />
    </>
  );
}
