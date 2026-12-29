import type { Metadata } from "next";
import ServiciosClientPage from "./servicios-client-page";

export const metadata: Metadata = {
  title: "Servicios de diseño web, branding y redes sociales",
  description: "Sitios web, tiendas en línea, logos, marcas, redes sociales, perfiles de Google, interiores y automatización para negocios en Waterbury, CT y en línea.",
  alternates: { canonical: "https://www.codedesignla.com/servicios" },
  openGraph: {
    title: "Servicios de diseño web, branding y redes sociales | CodeDesignLA",
    description: "Sitios web, tiendas en línea, logos, marcas, redes sociales, perfiles de Google, interiores y automatización para negocios en Waterbury, CT y en línea.",
    url: "https://www.codedesignla.com/servicios",
  },
};

export default function ServiciosPage() {
  return <ServiciosClientPage />;
}
