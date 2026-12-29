"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Watermark } from "@/components/ui/watermark";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { Project } from "@/lib/types";
import { categoryLabels } from "@/lib/types";

function getImageSrc(val: unknown): string | null {
  if (typeof val === "number" && val > 0) return `/api/images/${val}`;
  if (typeof val === "string") {
    const s = val.trim();
    if (!s) return null;
    if (s.startsWith("/")) return s;
    if (s.startsWith("http")) return s;
    if (/^\d+$/.test(s)) return `/api/images/${s}`;
  }
  return null;
}

type CategoryKey = keyof typeof categoryLabels;

function normalizeCategoryKey(input: unknown): CategoryKey {
  const raw = String(input ?? "").trim().toLowerCase();
  const normalized = raw.replace(/_/g, "-").replace(/\s+/g, "-");
  const aliases: Record<string, CategoryKey> = {
    appmovil: "app-movil",
    "app-movil": "app-movil",
    "mobile-app": "app-movil",
    mobile: "app-movil",
    tarjetas: "tarjetas",
    "business-cards": "tarjetas",
    redes: "redes",
    "redes-sociales": "redes",
    social: "redes",
    "social-media": "redes",
    logo: "logo",
    logos: "logo",
    website: "website",
    web: "website",
    "sitio-web": "website",
    otros: "otros",
    other: "otros",
  };
  const key = aliases[normalized] ?? (normalized as CategoryKey);
  return key in categoryLabels ? key : "website";
}

const angleLabels = {
  es: ["Vista principal", "Sección destacada", "Detalle del diseño", "Otra vista del trabajo", "Resultado final"],
  en: ["Main view", "Featured section", "Design detail", "Another view of the work", "Final result"],
};

export function ProjectDetail({ project }: { project: Project }) {
  const { language, t } = useLanguage();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const title =
    (language === "es" ? project?.title_es : project?.title_en) ||
    project?.title_es ||
    "Proyecto";
  const desc =
    (language === "es" ? project?.desc_es : project?.desc_en) ||
    project?.desc_es ||
    "";
  const location = (project?.location ?? "").trim();
  const categoryKey = normalizeCategoryKey((project as any)?.category);
  const categoryLabel =
    categoryLabels?.[categoryKey]?.[language] ?? String(categoryKey);

  const gallery = (
    Array.isArray((project as any)?.gallery_images)
      ? (project as any).gallery_images
      : []
  )
    .map(getImageSrc)
    .filter(Boolean) as string[];
  const coverSrc = getImageSrc((project as any)?.cover_image) || gallery[0];
  const photos = gallery.length > 0 ? gallery : coverSrc ? [coverSrc] : [];

  const openPhoto = (index: number) => setLightbox(index);

  useEffect(() => {
    if (lightbox === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [lightbox]);
  const step = (dir: number) =>
    setLightbox((current) =>
      current === null
        ? null
        : (current + dir + photos.length) % photos.length,
    );

  return (
    <div className="py-8 md:py-12">
      <div className="mx-auto max-w-[1100px] px-4 md:px-6 lg:px-8">
        <Link
          href="/proyectos"
          className="mb-6 inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projects.backToProjects}
        </Link>

        {/* Título y descripción legibles, fuera de la foto */}
        <p className="text-sm font-medium uppercase tracking-wide text-foreground/50">
          {categoryLabel}
          {location ? ` · ${location}` : ""}
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">
          {title}
        </h1>
        {desc ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/70">
            {desc}
          </p>
        ) : null}

        {/* Foto principal: tocar para abrir */}
        {coverSrc ? (
          <button
            type="button"
            onClick={() => openPhoto(0)}
            className="reveal group relative mt-8 block aspect-[16/9] w-full overflow-hidden rounded-2xl text-left"
            aria-label={language === "es" ? "Abrir foto" : "Open photo"}
          >
            <Image
              src={coverSrc}
              alt={title}
              fill
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              sizes="100vw"
              unoptimized={coverSrc.startsWith("/api/images/")}
            />
            <Watermark />
          </button>
        ) : null}

        {/* Galería: 5 fotos del trabajo desde distintos ángulos/secciones */}
        {photos.length > 1 ? (
          <section className="mt-12">
            <h2 className="text-xl font-bold">{t.projects.gallery}</h2>
            <p className="mt-1 text-sm text-foreground/60">
              {language === "es"
                ? "Toca cualquier foto para verla en grande."
                : "Tap any photo to view it larger."}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {photos.map((src, index) => (
                <figure
                  key={`${src}-${index}`}
                  className={`reveal ${index === 0 ? "col-span-2 md:col-span-1" : ""}`}
                  style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
                >
                  <button
                    type="button"
                    onClick={() => openPhoto(index)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl"
                    aria-label={`${angleLabels[language][index] || title}`}
                  >
                    <Image
                      src={src}
                      alt={`${title} — ${angleLabels[language][index] || index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                      unoptimized={src.startsWith("/api/images/")}
                    />
                    <Watermark />
                  </button>
                  <figcaption className="mt-2 text-xs text-foreground/55">
                    {angleLabels[language][index] || `${index + 1}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Una sola llamada a la acción, sin bloques repetidos */}
        <section className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-muted/30 p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <h2 className="text-xl font-bold">{t.projects.likeStyle}</h2>
            <p className="mt-1 text-sm text-foreground/65">{t.projects.likeDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={`/contacto?servicio=${categoryKey}`}>
                {t.projects.requestQuote}
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://wa.me/15709144529" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
            {categoryKey === "website" && (project as any)?.project_url ? (
              <Button variant="outline" asChild>
                <a href={String((project as any).project_url)} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  {t.projects.visit}
                </a>
              </Button>
            ) : null}
          </div>
        </section>
      </div>

      {/* Visor de fotos a pantalla completa (portal: siempre centrado en el celular) */}
      {lightbox !== null && photos[lightbox]
        ? createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black p-4"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100dvh",
            backgroundColor: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            onClick={() => setLightbox(null)}
            aria-label={language === "es" ? "Cerrar" : "Close"}
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label={language === "es" ? "Anterior" : "Previous"}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src={photos[lightbox]}
                alt={`${title} — ${angleLabels[language][lightbox] || lightbox + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                unoptimized={photos[lightbox].startsWith("/api/images/")}
              />
              <Watermark />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/75">
              {angleLabels[language][lightbox] || ""} · {lightbox + 1} / {photos.length}
            </figcaption>
          </figure>
          <button
            type="button"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label={language === "es" ? "Siguiente" : "Next"}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>,
        document.body,
          )
        : null}
    </div>
  );
}
