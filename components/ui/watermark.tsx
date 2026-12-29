/**
 * Marca de agua discreta de CodeDesignLA para todas las fotografías.
 * Se coloca dentro de un contenedor `relative`.
 */
export function Watermark() {
  return (
    <span className="pointer-events-none absolute bottom-2 right-3 select-none text-[11px] font-medium tracking-wide text-white/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
      codedesignla.com
    </span>
  );
}
