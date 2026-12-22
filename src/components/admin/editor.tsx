"use client";

import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import { logout, save } from "@/app/(admin)/admin/actions";
import { artKeys, socialKeys, type ArtKey, type Content, type SocialKey } from "@/data/content";
import type { Localized } from "@/i18n";
import { buttonClass, inputClass, quietButtonClass } from "./styles";

const socialNames: Record<SocialKey, string> = {
  instagram: "Instagram",
  x: "X",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

const artNames: Record<ArtKey, string> = {
  laudde: "Lista de laudos",
  whatsapp: "Balões de conversa",
  bus: "Horários de ônibus",
  forest: "Árvore de links",
  heart: "Coração",
  "text-green": "Só o nome, fundo verde",
  "text-blue": "Só o nome, fundo azul",
  "text-sand": "Só o nome, fundo areia",
  "text-dark": "Só o nome, fundo escuro",
};

type Feedback = { ok: boolean; message: string } | null;

export function Editor({ initial }: { initial: Content }) {
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [pending, startTransition] = useTransition();
  const dirty = content !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(patch: Partial<Content>) {
    setContent((current) => ({ ...current, ...patch }));
    // Os erros são marcados por posição; depois de uma mudança podem não valer mais.
    setErrors({});
    setFeedback(null);
  }

  function submit() {
    const sent = content;
    startTransition(async () => {
      try {
        const result = await save(sent);
        setErrors(result.ok ? {} : result.errors);
        setFeedback(result.ok ? { ok: true, message: "Salvo. O site já está atualizado." } : result);
        if (result.ok) {
          setSaved(sent);
          return;
        }
        // Abre os itens com erro para que os campos marcados apareçam.
        const withError = Object.keys(result.errors).flatMap((path) => {
          const [list, index] = path.split(".");
          return list === "projects" || list === "writing" ? sent[list][Number(index)].id : [];
        });
        setOpened((ids) => [...new Set([...ids, ...withError])]);
      } catch {
        setFeedback({ ok: false, message: "Não consegui salvar. Confira sua conexão e tente de novo." });
      }
    });
  }

  return (
    <>
      <header className="mb-10 flex items-center justify-between gap-4">
        <h1 className="text-[25px] leading-[30px] tracking-[-0.02em]">Links da página inicial</h1>
        <form action={logout}>
          <button type="submit" className={quietButtonClass}>
            Sair
          </button>
        </form>
      </header>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="flex flex-col gap-12"
      >
        <Section title="Redes sociais" hint="Um campo vazio deixa o ícone apagado.">
          <div className="grid gap-4 sm:grid-cols-2">
            {socialKeys.map((key) => (
              <Field
                key={key}
                label={socialNames[key]}
                type="url"
                value={content.socials[key]}
                error={errors[`socials.${key}`]}
                onChange={(value) => change({ socials: { ...content.socials, [key]: value } })}
              />
            ))}
          </div>
        </Section>

        <Section title="Vídeo" hint="Com um link do YouTube, a capa aparece sozinha. Sem título, a seção some do site.">
          <LocalizedFields
            label="Título"
            value={content.video.title}
            path="video.title"
            errors={errors}
            onChange={(title) => change({ video: { ...content.video, title } })}
          />
          <Field
            label="Link"
            type="url"
            value={content.video.href}
            error={errors["video.href"]}
            onChange={(href) => change({ video: { ...content.video, href } })}
          />
        </Section>

        <ListSection
          title="Projetos"
          hint="O primeiro da lista aparece em destaque."
          addLabel="Adicionar projeto"
          items={content.projects}
          path="projects"
          opened={opened}
          onOpenedChange={setOpened}
          nameOf={(project) => project.title}
          create={(id) => ({
            id,
            title: "",
            tag: "",
            description: { pt: "", en: "" },
            href: "",
            art: "text-green" as const,
          })}
          onChange={(projects) => change({ projects })}
        >
          {(project, update, path) => (
            <>
              <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
                <Field
                  label="Nome"
                  value={project.title}
                  error={errors[`${path}.title`]}
                  onChange={(title) => update({ title })}
                />
                <Field
                  label="Selo (opcional)"
                  value={project.tag}
                  error={errors[`${path}.tag`]}
                  onChange={(tag) => update({ tag })}
                />
              </div>
              <LocalizedFields
                label="Descrição"
                value={project.description}
                path={`${path}.description`}
                errors={errors}
                onChange={(description) => update({ description })}
              />
              <Field
                label="Link"
                type="url"
                value={project.href}
                error={errors[`${path}.href`]}
                onChange={(href) => update({ href })}
              />
              <ArtSelect value={project.art} onChange={(art) => update({ art })} />
            </>
          )}
        </ListSection>

        <ListSection
          title="Textos"
          hint="Sem link, o título aparece sem clique."
          addLabel="Adicionar texto"
          items={content.writing}
          path="writing"
          opened={opened}
          onOpenedChange={setOpened}
          nameOf={(item) => item.title.pt}
          create={(id) => ({ id, title: { pt: "", en: "" }, href: "" })}
          onChange={(writing) => change({ writing })}
        >
          {(item, update, path) => (
            <>
              <LocalizedFields
                label="Título"
                value={item.title}
                path={`${path}.title`}
                errors={errors}
                onChange={(title) => update({ title })}
              />
              <Field
                label="Link"
                type="url"
                value={item.href}
                error={errors[`${path}.href`]}
                onChange={(href) => update({ href })}
              />
            </>
          )}
        </ListSection>

        <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper">
          <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4 px-5 py-3 sm:px-6">
            <p role="status" className={`text-label ${feedback && !feedback.ok ? "text-danger" : "text-body"}`}>
              {feedback?.message ?? (dirty ? "Há mudanças não salvas." : "Tudo salvo.")}
            </p>
            <button type="submit" disabled={pending || !dirty} className={buttonClass}>
              {pending ? "Salvando…" : "Salvar"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

function Section({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="border-b border-line pb-3">
        <h2 className="text-item">{title}</h2>
        <p className="text-label mt-1 text-muted">{hint}</p>
      </div>
      {children}
    </section>
  );
}

type FieldProps = {
  label: string;
  value: string;
  error?: string;
  type?: "text" | "url";
  onChange: (value: string) => void;
};

function Field({ label, value, error, type = "text", onChange }: FieldProps) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-label mb-1.5 block text-muted">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={type === "url" ? "https://" : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
      {error && (
        <p id={`${id}-error`} className="text-label mt-1 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type LocalizedFieldsProps = {
  label: string;
  value: Localized;
  path: string;
  errors: Record<string, string>;
  onChange: (value: Localized) => void;
};

function LocalizedFields({ label, value, path, errors, onChange }: LocalizedFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field
        label={`${label} em português`}
        value={value.pt}
        error={errors[`${path}.pt`]}
        onChange={(pt) => onChange({ ...value, pt })}
      />
      <Field
        label={`${label} em inglês`}
        value={value.en}
        error={errors[`${path}.en`]}
        onChange={(en) => onChange({ ...value, en })}
      />
    </div>
  );
}

function ArtSelect({ value, onChange }: { value: ArtKey; onChange: (value: ArtKey) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-label mb-1.5 block text-muted">
        Ilustração
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value as ArtKey)} className={inputClass}>
        {artKeys.map((key) => (
          <option key={key} value={key}>
            {artNames[key]}
          </option>
        ))}
      </select>
    </div>
  );
}

type ListSectionProps<T extends { id: string }> = {
  title: string;
  hint: string;
  addLabel: string;
  items: T[];
  path: string;
  opened: string[];
  onOpenedChange: (ids: string[]) => void;
  nameOf: (item: T) => string;
  create: (id: string) => T;
  onChange: (items: T[]) => void;
  children: (item: T, update: (patch: Partial<T>) => void, path: string) => ReactNode;
};

function ListSection<T extends { id: string }>({
  title,
  hint,
  addLabel,
  items,
  path,
  opened,
  onOpenedChange,
  nameOf,
  create,
  onChange,
  children,
}: ListSectionProps<T>) {
  function move(index: number, step: number) {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    onChange(next);
  }

  function add() {
    const id = crypto.randomUUID();
    onOpenedChange([...opened, id]);
    onChange([...items, create(id)]);
  }

  return (
    <Section title={title} hint={hint}>
      <ul className="flex flex-col gap-3">
        {items.map((item, index) => {
          const name = nameOf(item) || "Sem nome";
          const itemPath = `${path}.${index}`;
          const open = opened.includes(item.id);
          return (
            <li key={item.id} className="rounded-xl border border-line px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-item min-w-0 break-words">{name}</h3>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                    aria-label={`Subir ${name}`}
                    className={quietButtonClass}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={index === items.length - 1}
                    onClick={() => move(index, 1)}
                    aria-label={`Descer ${name}`}
                    className={quietButtonClass}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={`${open ? "Fechar" : "Editar"} ${name}`}
                    onClick={() => onOpenedChange(open ? opened.filter((id) => id !== item.id) : [...opened, item.id])}
                    className={quietButtonClass}
                  >
                    {open ? "Fechar" : "Editar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(items.filter((other) => other !== item))}
                    aria-label={`Remover ${name}`}
                    className={quietButtonClass}
                  >
                    Remover
                  </button>
                </div>
              </div>
              {open && (
                <div className="mt-4 flex flex-col gap-4 pb-1">
                  {children(
                    item,
                    (patch) => onChange(items.map((other) => (other === item ? { ...item, ...patch } : other))),
                    itemPath,
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={add} className={`${quietButtonClass} self-start`}>
        {addLabel}
      </button>
    </Section>
  );
}
