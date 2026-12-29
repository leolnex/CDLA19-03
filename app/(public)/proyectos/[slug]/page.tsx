import type { Metadata } from 'next'
import { getProjectBySlug } from '@/lib/data'
import { ProjectDetail } from '@/components/projects/project-detail'
import { notFound } from 'next/navigation'

// Force dynamic rendering to avoid build-time blob access
export const dynamic = 'force-dynamic'

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return <ProjectDetail project={project} />
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project: any = await getProjectBySlug(slug)
  if (!project) return { title: 'Proyecto' }
  const title = project.title_es || project.title_en || 'Proyecto'
  const description =
    project.desc_es ||
    project.desc_en ||
    `Proyecto de ${title} creado por CodeDesignLA en Waterbury, CT.`
  const image =
    typeof project.cover_image === 'string' && project.cover_image.startsWith('http')
      ? project.cover_image
      : undefined
  return {
    title,
    description,
    alternates: { canonical: `https://www.codedesignla.com/proyectos/${slug}` },
    openGraph: {
      title: `${title} | CodeDesignLA`,
      description,
      url: `https://www.codedesignla.com/proyectos/${slug}`,
      type: 'article',
      images: image ? [{ url: image, alt: title }] : undefined,
    },
  }
}
