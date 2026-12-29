import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Reveal } from '@/components/providers/reveal'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="page-enter flex-1">{children}</main>
      <Footer />
      <Reveal />
    </div>
  )
}
