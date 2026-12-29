'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/components/providers/language-provider'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Watermark } from '@/components/ui/watermark'
import { Users, Target, Award, Clock, ArrowRight } from 'lucide-react'

export default function AcercaDePage() {
  const { language } = useLanguage()
  const es = language === 'es'

  const values = [
    {
      icon: <Target className="h-6 w-6" />,
      title: es ? 'Claridad' : 'Clarity',
      desc: es
        ? 'Comunicación directa y propuestas fáciles de entender, sin letra pequeña.'
        : 'Direct communication and proposals that are easy to understand, no fine print.',
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: es ? 'Calidad' : 'Quality',
      desc: es
        ? 'Diseño cuidado en cada detalle, pensado para que tu negocio se vea profesional.'
        : 'Careful design in every detail, made to make your business look professional.',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: es ? 'Puntualidad' : 'On time',
      desc: es
        ? 'Tiempos acordados por escrito y entregas sin sorpresas.'
        : 'Timelines agreed in writing and deliveries with no surprises.',
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: es ? 'Cercanía' : 'Partnership',
      desc: es
        ? 'Trabajamos contigo paso a paso; tu visión guía cada proyecto.'
        : 'We work with you step by step; your vision guides every project.',
    },
  ]

  const services = es
    ? ['Sitios web', 'Tiendas en línea', 'Logos y marcas', 'Redes sociales', 'Tarjetas de presentación', 'Perfil de empresa en Google', 'Diseño de interiores', 'Automatización para negocios']
    : ['Websites', 'Online stores', 'Logos & branding', 'Social media', 'Business cards', 'Google Business Profile', 'Interior design', 'Business automation']

  const steps = es
    ? [
        ['1. Conversamos', 'Nos cuentas tu idea y lo que necesita tu negocio.'],
        ['2. Propuesta clara', 'Recibes alcance, tiempos y precio por escrito.'],
        ['3. Diseñamos contigo', 'Ves avances, pides ajustes y apruebas cada etapa.'],
        ['4. Publicamos y acompañamos', 'Lanzamos tu proyecto y te ayudamos a mantenerlo.'],
      ]
    : [
        ['1. We talk', 'You tell us your idea and what your business needs.'],
        ['2. Clear proposal', 'You get scope, timeline and price in writing.'],
        ['3. We design with you', 'You see progress, request changes and approve each stage.'],
        ['4. Launch & support', 'We launch your project and help you maintain it.'],
      ]

  return (
    <div className="py-14 md:py-20">
      <div className="mx-auto max-w-[1100px] px-4 md:px-6 lg:px-8">
        {/* Encabezado con foto real */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="reveal">
            <p className="text-sm font-medium uppercase tracking-wide text-foreground/50">
              {es ? 'Acerca de nosotros' : 'About us'}
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">
              {es ? 'Diseño y tecnología para hacer crecer tu negocio' : 'Design and technology to grow your business'}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-foreground/70">
              {es
                ? 'CodeDesignLA ayuda a negocios locales a verse profesionales y vender más: sitios web, marcas, redes sociales, perfiles de Google y espacios diseñados con cuidado. Trabajamos en español e inglés, con propuestas claras y acompañamiento en cada paso.'
                : 'CodeDesignLA helps local businesses look professional and sell more: websites, branding, social media, Google profiles and carefully designed spaces. We work in Spanish and English, with clear proposals and support at every step.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contacto">{es ? 'Cuéntanos tu proyecto' : 'Tell us about your project'}</Link>
              </Button>
              <Button variant="outline" asChild size="lg">
                <Link href="/proyectos">{es ? 'Ver proyectos' : 'View projects'}</Link>
              </Button>
            </div>
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl" style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&h=750&fit=crop"
              alt={es ? 'Equipo de CodeDesignLA trabajando' : 'CodeDesignLA team at work'}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <Watermark />
          </div>
        </div>

        {/* Qué hacemos */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">{es ? 'Qué hacemos' : 'What we do'}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {services.map((service) => (
              <Link
                key={service}
                href="/servicios"
                className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-muted"
              >
                {service}
              </Link>
            ))}
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">{es ? 'Cómo trabajamos' : 'How we work'}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, desc], index) => (
              <Card
                key={title}
                className="reveal border-border hover:shadow-lg"
                style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}
              >
                <CardContent className="p-5">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Valores */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">{es ? 'Nuestros valores' : 'Our values'}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="reveal border-border hover:shadow-lg"
                style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}
              >
                <CardContent className="p-5">
                  <div className="mb-3 text-foreground/70">{value.icon}</div>
                  <h3 className="font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/65">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA único */}
        <section className="mt-16 rounded-2xl border border-border bg-muted/30 p-8 text-center">
          <h2 className="text-2xl font-bold">
            {es ? '¿Listo para trabajar juntos?' : 'Ready to work together?'}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-foreground/65">
            {es
              ? 'Cuéntanos qué necesita tu negocio y te responderemos con una propuesta clara.'
              : 'Tell us what your business needs and we will reply with a clear proposal.'}
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/contacto">
              {es ? 'Contactar' : 'Contact'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  )
}
