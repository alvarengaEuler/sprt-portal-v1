import Image from "next/image";
import portrait from "@/assets/euler.jpg";
import { latestVideo, site, socials, writing } from "@/data/site";
import { dictionaries, htmlLang, paths, type Locale } from "@/i18n";
import { absoluteUrl } from "@/lib/metadata";
import { ExternalLink } from "./external-link";
import { BrandIcon, ExternalArrow } from "./icons";
import { Newsletter } from "./newsletter";
import { BemzinhoArt, LauddeArt, LinkForestArt, WhatsAppLinkArt, ZapBussArt } from "./project-art";
import { ProjectCard } from "./project-card";
import { ProjectsWidget } from "./projects-widget";
import { SettingsBar } from "./settings-bar";

const cards = [
  {
    title: "Laudde Vet",
    description: { pt: "SaaS para gerenciar laudos veterinários", en: "SaaS for managing veterinary reports" },
    href: "https://laudde-vet.vercel.app",
    icon: "clipboard",
    Art: LauddeArt,
    featured: true,
  },
  {
    title: "WhatsApp Link",
    tag: "BETA",
    description: { pt: "link direto com mensagem", en: "direct link with a message" },
    href: "https://wp-link.vercel.app",
    icon: "message",
    Art: WhatsAppLinkArt,
  },
  {
    title: "Zap Buss",
    description: { pt: "horários de ônibus da sua cidade", en: "bus schedules in your city" },
    href: "https://zapbuss.vercel.app",
    icon: "bus",
    Art: ZapBussArt,
  },
  {
    title: "Link Forest",
    description: { pt: "microblog para criar florestas de links", en: "microblog for growing link forests" },
    href: "https://link-forest.vercel.app",
    icon: "tree",
    Art: LinkForestArt,
  },
  {
    title: "Bemzinho",
    description: { pt: "app para o Dia dos Namorados", en: "an app for Valentine’s Day" },
    href: "https://bemzinho.vercel.app",
    icon: "heart",
    Art: BemzinhoArt,
  },
] as const;

function structuredData(locale: Locale) {
  const t = dictionaries[locale];
  const url = absoluteUrl(paths.home[locale]);
  const inLanguage = htmlLang[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#site`, name: site.name, url: site.url, inLanguage: Object.values(htmlLang) },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: t.homeTitle,
        inLanguage,
        isPartOf: { "@id": `${site.url}/#site` },
        mainEntity: {
          "@type": "Person",
          name: site.name,
          url: site.url,
          description: t.homeDescription,
          image: absoluteUrl(portrait.src),
          sameAs: [site.github, ...socials.flatMap((s) => s.href ?? [])],
        },
      },
    ],
  };
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c") }}
      />
      <a
        href="#projects"
        className="sr-only rounded-lg bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10"
      >
        {t.skipToProjects}
      </a>
      <div className="relative mx-auto grid max-w-[680px] grid-cols-1 gap-9 px-5 pt-13 pb-14 sm:gap-11 sm:px-8 sm:pb-16 lg:max-w-[1188px] lg:grid-cols-[minmax(0,380fr)_minmax(0,679fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(40px,4.5vw,65px)] lg:gap-y-16">
        <SettingsBar locale={locale} page="home" />

        <header className="flex items-center gap-[18px]">
          <Image src={portrait} alt={t.photoAlt} sizes="64px" preload className="size-16 shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2">
              <h1 className="text-[25px] leading-[30px] tracking-[-0.02em] whitespace-nowrap">{site.name}</h1>
              <ul aria-label={t.socials} className="-mx-[5px] flex">
                {socials.map(({ name, icon, href }) => (
                  <li key={name}>
                    {href ? (
                      <ExternalLink href={href} locale={locale} className="flex size-[27px] items-center justify-center text-muted hover:text-ink">
                        <BrandIcon name={icon} />
                        <span className="sr-only">{name}</span>
                      </ExternalLink>
                    ) : (
                      <span aria-hidden="true" className="flex size-[27px] items-center justify-center text-muted opacity-45">
                        <BrandIcon name={icon} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-[3px] text-[15.5px] leading-[21px] text-pretty text-body italic">{t.tagline}</p>
          </div>
        </header>

        <main id="projects" tabIndex={-1} className="outline-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h2 className="sr-only">{t.projects}</h2>
          <ul className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2">
            {cards.map(({ Art, description, ...card }) => (
              <ProjectCard key={card.title} {...card} locale={locale} description={description[locale]} art={<Art locale={locale} />} />
            ))}
          </ul>
        </main>

        <aside className="flex flex-col gap-8">
          <section>
            <SectionTitle>{t.latestVideo}</SectionTitle>
            <Row locale={locale} title={latestVideo.title[locale]} action={t.watch} href={latestVideo.href} className="pt-[18px] pb-2.5" />
            <div className="text-label flex aspect-video items-center justify-center rounded-lg border border-line bg-slot text-body">
              {t.videoCover}
            </div>
          </section>
          <ProjectsWidget locale={locale} />
          <Newsletter t={t.newsletter} />
          <section>
            <SectionTitle>{t.writing}</SectionTitle>
            <ul className="pt-2">
              {writing.map((item) => (
                <li key={item.title.pt} className="-mx-2 rounded-[10px] border-line px-2 not-first:border-t">
                  <Row locale={locale} title={item.title[locale]} action={t.read} href={item.href} className="py-3" />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label border-b border-line pb-3 tracking-widest text-muted uppercase">{children}</h2>
  );
}

type RowProps = { locale: Locale; title: string; action: string; href?: string; className: string };

function Row({ locale, title, action, href, className }: RowProps) {
  const content = (
    <>
      <span className="text-item">{title}</span>
      <span className="text-label flex items-center leading-[1.625rem] whitespace-nowrap text-muted">
        {action}
        {href && <ExternalArrow />}
      </span>
    </>
  );
  const classes = `flex items-start justify-between gap-4 ${className}`;
  return href ? (
    <ExternalLink href={href} locale={locale} className={`${classes} underline-offset-4 hover:underline`}>
      {content}
    </ExternalLink>
  ) : (
    <div className={classes}>{content}</div>
  );
}
