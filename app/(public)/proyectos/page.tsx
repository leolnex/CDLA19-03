import type { Metadata } from "next";
import ProyectosClientPage from "./proyectos-client-page";

export const metadata: Metadata = {
  title: "Portafolio de proyectos de diseño web y branding",
  description: "Ejemplos de sitios web, tiendas, logos, tarjetas, redes sociales e interiores creados por CodeDesignLA.",
  alternates: { canonical: "https://www.codedesignla.com/proyectos" },
  openGraph: {
    title: "Portafolio de proyectos de diseño web y branding | CodeDesignLA",
    description: "Ejemplos de sitios web, tiendas, logos, tarjetas, redes sociales e interiores creados por CodeDesignLA.",
    url: "https://www.codedesignla.com/proyectos",
  },
};

export default function ProyectosPage() {
  return <ProyectosClientPage />;
}
