import type { Metadata } from "next";
import Image from "next/image";
import { ExternalArrow, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Newsletter } from "@/components/newsletter";
import { BemzinhoArt, LauddeArt, LinkForestArt, WhatsAppLinkArt, ZapBussArt } from "@/components/project-art";
import { ProjectCard } from "@/components/project-card";
import { ProjectsWidget } from "@/components/projects-widget";
import portrait from "@/assets/euler.jpg";
import { latestVideo, site, writing } from "@/data/site";
import { homeTitle, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({ title: homeTitle, description: site.description, path: "/" }),
  title: { absolute: homeTitle },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#site`, name: site.name, url: site.url, inLanguage: "pt-BR" },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#perfil`,
      url: site.url,
      name: homeTitle,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${site.url}/#site` },
      mainEntity: {
        "@type": "Person",
        name: site.name,
        url: site.url,
        description: site.description,
        image: new URL(portrait.src, site.url).href,
        sameAs: [site.github, site.linkedin],
      },
    },
  ],
};

export default function Home() {
  return (
    <>
    <a href="#projetos" className="sr-only rounded-lg bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10">
      Pular para os projetos
    </a>
    <div className="mx-auto grid grid-cols-1 max-w-[680px] gap-9 px-5 pt-7 pb-14 sm:gap-11 sm:px-8 sm:pt-11 sm:pb-16 lg:max-w-[1188px] lg:grid-cols-[minmax(0,380fr)_minmax(0,679fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(40px,4.5vw,65px)] lg:gap-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="flex items-center gap-[18px]">
        <Image src={portrait} alt={`Foto de ${site.name}`} sizes="64px" preload className="size-16 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <h1 className="text-[25px] leading-[30px] tracking-[-0.02em]">{site.name}</h1>
          <p className="mt-[3px] text-[15.5px] leading-[21px] text-pretty text-[#555] italic">{site.tagline}</p>
        </div>
        <nav aria-label="Redes" className="-mr-[13px] flex self-start text-[#757575]">
          <a href={site.github} aria-label="GitHub" className="flex size-11 items-center justify-center hover:text-ink">
            <GitHubIcon />
          </a>
          <a href={site.linkedin} aria-label="LinkedIn" className="flex size-11 items-center justify-center hover:text-ink">
            <LinkedInIcon />
          </a>
        </nav>
      </header>

      <main id="projetos" tabIndex={-1} className="outline-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <h2 className="sr-only">Projetos</h2>
        <ul className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2">
          <ProjectCard featured title="Laudde Vet" description="SaaS para gerenciar laudos veterinários" href="https://laudde-vet.vercel.app" icon="clipboard" art={<LauddeArt />} />
          <ProjectCard title="WhatsApp Link" tag="BETA" description="link direto com mensagem" href="https://wp-link.vercel.app" icon="message" art={<WhatsAppLinkArt />} />
          <ProjectCard title="Zap Buss" description="horários de ônibus da sua cidade" href="https://zapbuss.vercel.app" icon="bus" art={<ZapBussArt />} />
          <ProjectCard title="Link Forest" description="microblog para criar florestas de links" href="https://link-forest.vercel.app" icon="tree" art={<LinkForestArt />} />
          <ProjectCard title="Bemzinho" description="app para o Dia dos Namorados" href="https://bemzinho.vercel.app" icon="heart" art={<BemzinhoArt />} />
        </ul>
      </main>

      <aside className="flex flex-col gap-8">
        <section>
          <SectionTitle>Último vídeo</SectionTitle>
          <Row title={latestVideo.title} action="assistir" href={latestVideo.href} className="pt-[18px] pb-2.5" />
          <div className="text-label flex aspect-video items-center justify-center rounded-lg border border-line bg-slot text-body">
            capa do vídeo
          </div>
        </section>
        <ProjectsWidget />
        <Newsletter />
        <section>
          <SectionTitle>Textos</SectionTitle>
          <ul className="pt-2">
            {writing.map((item) => (
              <li key={item.title} className="-mx-2 rounded-[10px] border-line px-2 not-first:border-t">
                <Row title={item.title} action="ler" href={item.href} className="py-3" />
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

type RowProps = { title: string; action: string; href?: string; className: string };

function Row({ title, action, href, className }: RowProps) {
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
    <a href={href} className={`${classes} decoration-line underline-offset-4 hover:underline`}>{content}</a>
  ) : (
    <div className={classes}>{content}</div>
  );
}
