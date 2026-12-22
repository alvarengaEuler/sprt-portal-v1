import Image from "next/image";
import portrait from "@/assets/euler.jpg";
import { socialKeys, type ArtKey, type Content } from "@/data/content";
import { site } from "@/data/site";
import { dictionaries, htmlLang, paths, type Locale } from "@/i18n";
import { getContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";
import { youtubeCover } from "@/lib/youtube";
import { ExternalLink } from "./external-link";
import { BrandIcon, ExternalArrow, RightArrow } from "./icons";
import { Newsletter } from "./newsletter";
import { BemzinhoArt, LauddeArt, LinkForestArt, TextArt, WhatsAppLinkArt, ZapBussArt } from "./project-art";
import { ProjectCard } from "./project-card";
import { ProjectsWidget } from "./projects-widget";
import { SettingsBar } from "./settings-bar";

const illustrations = {
  laudde: { icon: "clipboard", Art: LauddeArt },
  whatsapp: { icon: "message", Art: WhatsAppLinkArt },
  bus: { icon: "bus", Art: ZapBussArt },
  forest: { icon: "tree", Art: LinkForestArt },
  heart: { icon: "heart", Art: BemzinhoArt },
} as const;

const socialNames = { instagram: "Instagram", x: "X", linkedin: "LinkedIn", youtube: "YouTube" };

function illustrate(art: ArtKey, title: string, locale: Locale) {
  switch (art) {
    case "text-green":
    case "text-blue":
    case "text-sand":
    case "text-dark":
      return { icon: "link", art: <TextArt title={title} tone={art} /> } as const;
    default: {
      const { icon, Art } = illustrations[art];
      return { icon, art: <Art locale={locale} /> };
    }
  }
}

function structuredData(locale: Locale, socials: Content["socials"]) {
  const t = dictionaries[locale];
  const url = absoluteUrl(paths.home[locale]);
  const inLanguage = htmlLang[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        name: site.name,
        url: site.url,
        inLanguage: Object.values(htmlLang),
      },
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
          sameAs: [site.github, ...Object.values(socials).filter(Boolean)],
        },
      },
    ],
  };
}

export async function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const content = await getContent();
  const { video, writing } = content;
  const cover = youtubeCover(video.href);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(locale, content.socials)).replace(/</g, "\\u003c"),
        }}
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
          <Image
            src={portrait}
            alt={t.photoAlt}
            sizes="64px"
            preload
            className="size-16 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2">
              <h1 className="text-[25px] leading-[30px] tracking-[-0.02em] whitespace-nowrap">{site.name}</h1>
              <ul aria-label={t.socials} className="-mx-[5px] flex">
                {socialKeys.map((key) => {
                  const href = content.socials[key];
                  return (
                    <li key={key}>
                      {href ? (
                        <ExternalLink
                          href={href}
                          locale={locale}
                          className="flex size-[27px] items-center justify-center text-muted hover:text-ink"
                        >
                          <BrandIcon name={key} />
                          <span className="sr-only">{socialNames[key]}</span>
                        </ExternalLink>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex size-[27px] items-center justify-center text-muted opacity-45"
                        >
                          <BrandIcon name={key} />
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="mt-[3px] text-[15.5px] leading-[21px] text-pretty text-body italic">{t.tagline}</p>
          </div>
        </header>

        <main id="projects" tabIndex={-1} className="outline-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h2 className="mb-2 text-xl leading-7 font-semibold tracking-[-0.02em] text-balance sm:sr-only">
            {t.projects}
          </h2>
          <ul className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 sm:gap-y-7">
            {content.projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description[locale]}
                href={project.href}
                tag={project.tag}
                locale={locale}
                featured={index === 0}
                {...illustrate(project.art, project.title, locale)}
              />
            ))}
          </ul>
        </main>

        <aside className="flex flex-col gap-8">
          {video.title[locale] && (
            // No celular o vídeo é só uma linha, e some enquanto não tiver link.
            <section className={video.href ? undefined : "max-sm:hidden"}>
              <SectionTitle>{t.latestVideo}</SectionTitle>
              <Row
                locale={locale}
                title={video.title[locale]}
                action={t.watch}
                href={video.href}
                className="py-3 sm:pt-[18px] sm:pb-2.5"
              />
              {cover ? (
                // O título acima já é o link; a capa repete o mesmo destino só para o mouse.
                <a
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden overflow-hidden rounded-lg border border-line sm:block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cover} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                </a>
              ) : (
                <div className="text-label hidden aspect-video items-center justify-center rounded-lg border border-line bg-slot text-body sm:flex">
                  {t.videoCover}
                </div>
              )}
            </section>
          )}
          <ProjectsWidget locale={locale} />
          <Newsletter t={t.newsletter} />
          {writing.length > 0 && (
            <section>
              <SectionTitle>{t.writing}</SectionTitle>
              <ul className="sm:pt-2">
                {writing.map((item) => (
                  <li key={item.id} className="-mx-2 rounded-[10px] border-line px-2 sm:not-first:border-t">
                    <Row locale={locale} title={item.title[locale]} action={t.read} href={item.href} className="py-3" />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl leading-7 font-semibold tracking-[-0.02em] sm:border-b sm:border-line sm:pb-3 sm:font-mono sm:text-[0.71875rem] sm:leading-[1.1875rem] sm:font-normal sm:tracking-widest sm:text-muted sm:uppercase">
      {children}
    </h2>
  );
}

type RowProps = { locale: Locale; title: string; action: string; href?: string; className: string };

function Row({ locale, title, action, href, className }: RowProps) {
  const content = (
    <>
      <span className="text-item">{title}</span>
      <span className="text-label flex items-center leading-[1.625rem] whitespace-nowrap text-muted">
        <span className={`items-center ${href ? "hidden sm:flex" : "flex"}`}>
          {action}
          {href && <ExternalArrow />}
        </span>
        {href && (
          <span className="sm:hidden">
            <RightArrow />
          </span>
        )}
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
