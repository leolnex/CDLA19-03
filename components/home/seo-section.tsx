import Link from "next/link";

/**
 * Contenido SEO bilingüe (español e inglés) para búsquedas de
 * páginas web, publicidad, branding y presencia digital.
 */
const faqs = [
  {
    q: "¿Dónde puedo crear una página web para mi negocio en Waterbury, CT?",
    a: "En CodeDesignLA diseñamos páginas web profesionales, tiendas en línea y páginas de reservas para negocios en Waterbury, Connecticut y en línea, en español e inglés.",
  },
  {
    q: "¿Hacen publicidad y diseño de marcas para negocios?",
    a: "Sí. Creamos logos, identidad visual, publicidad para redes sociales, tarjetas de presentación y contenido que ayuda a que tu negocio se vea profesional y consiga clientes.",
  },
  {
    q: "Where can I get a website and advertising for my business?",
    a: "CodeDesignLA builds professional websites, online stores, logos, branding, social media advertising and Google Business Profiles for businesses in Waterbury, CT and online, in English and Spanish.",
  },
  {
    q: "Do you help businesses show up on Google?",
    a: "Yes. We set up and optimize Google Business Profiles, local SEO basics, reviews and digital presence so customers can find your business on Google and Maps.",
  },
];

export function SeoSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section className="py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-[1100px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="reveal">
            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
              Páginas web y publicidad para negocios en Waterbury, CT
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/70">
              Si buscas <strong>crear una página web</strong>, una{" "}
              <strong>tienda en línea</strong> o <strong>publicidad</strong>{" "}
              para tu negocio, CodeDesignLA te ayuda en español: diseño de
              páginas web, logos y marcas, redes sociales, tarjetas de
              presentación, perfiles de empresa en Google y diseño de
              interiores, con propuestas claras y acompañamiento paso a paso.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/70">
              Trabajamos con restaurantes, tiendas, salones, talleres,
              clínicas y negocios locales que quieren verse profesionales y
              aparecer en Google cuando los clientes buscan sus servicios.
            </p>
            <Link
              href="/servicios"
              className="mt-5 inline-block font-medium underline underline-offset-4 hover:text-foreground/70"
            >
              Ver servicios de diseño web y publicidad
            </Link>
          </div>

          <div className="reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
              Web design &amp; advertising for businesses in Waterbury, CT
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/70">
              Looking for <strong>web design</strong>, an{" "}
              <strong>online store</strong> or <strong>advertising</strong>{" "}
              for your business? CodeDesignLA builds professional websites,
              logos and branding, social media content, business cards,
              Google Business Profiles and interior design, in English and
              Spanish.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/70">
              We help restaurants, stores, salons, workshops, clinics and
              local businesses look professional and show up on Google when
              customers search for their services.
            </p>
            <Link
              href="/servicios"
              className="mt-5 inline-block font-medium underline underline-offset-4 hover:text-foreground/70"
            >
              View web design &amp; advertising services
            </Link>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-bold">
            Preguntas frecuentes · Frequently asked questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="reveal rounded-xl border border-border p-5"
              >
                <summary className="cursor-pointer font-semibold">
                  {faq.q}
                </summary>
                <p className="mt-3 leading-relaxed text-foreground/70">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
