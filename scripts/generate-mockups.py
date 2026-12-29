#!/usr/bin/env python3
"""Genera mockups SVG con la marca CodeDesignLA para servicios y proyectos demo.

Uso: python3 scripts/generate-mockups.py
Salida: public/images/servicios/<slug>-<1..4>.svg
        public/images/proyectos/<slug>.svg
"""
import html
import os

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "images")

# slug, tipo de mockup, color acento, titular corto
SERVICES = [
    ("sitio-web-profesional", "web", "#2563eb", "Sitio web profesional"),
    ("aplicacion-movil", "app", "#7c3aed", "Aplicación móvil"),
    ("diseno-de-logo", "logo", "#db2777", "Diseño de logo"),
    ("gestion-redes-sociales", "social", "#ea580c", "Redes sociales"),
    ("tarjetas-de-presentacion", "cards", "#0f766e", "Tarjetas de presentación"),
    ("presencia-digital-y-sitios-web", "web", "#0891b2", "Presencia digital"),
    ("marca-diseno-y-publicidad", "logo", "#b45309", "Marca y publicidad"),
    ("redes-sociales-y-contenido", "social", "#be185d", "Contenido para redes"),
    ("perfil-de-empresa-en-google-y-reputacion-local", "google", "#16a34a", "Perfil en Google"),
    ("diseno-de-interiores-y-visualizacion-de-espacios", "interior", "#a16207", "Diseño de interiores"),
    ("automatizacion-para-negocios", "flow", "#4f46e5", "Automatización"),
    ("comercio-y-ventas-digitales", "shop", "#dc2626", "Comercio digital"),
    ("servicios-creativos-a-medida", "creative", "#9333ea", "Servicios creativos"),
]

PROJECTS = [
    ("proyecto-1", "web", "#2563eb", "Sitio web · Restaurante"),
    ("proyecto-2", "shop", "#dc2626", "Tienda en línea · Demo"),
    ("proyecto-3", "logo", "#db2777", "Logo · Cafetería"),
    ("proyecto-4", "cards", "#0f766e", "Tarjetas · Demo"),
    ("proyecto-5", "social", "#ea580c", "Redes sociales · Demo"),
    ("proyecto-6", "web", "#0891b2", "Página de reservas"),
    ("proyecto-7", "interior", "#a16207", "Interior · Sala demo"),
    ("proyecto-8", "google", "#16a34a", "Perfil de Google · Demo"),
    ("proyecto-9", "app", "#7c3aed", "App móvil · Demo"),
    ("proyecto-10", "creative", "#9333ea", "Menú y marca · Demo"),
    ("proyecto-11", "flow", "#4f46e5", "Automatización · Demo"),
    ("proyecto-12", "logo", "#b45309", "Identidad visual · Demo"),
]

INK = "#111827"
PAPER = "#f8fafc"


def logo_mark(x, y, scale=1.0, dark=True):
    """Marca de cuadros de CodeDesignLA."""
    c = INK if dark else "#ffffff"
    s = 14 * scale
    g = 4 * scale
    cells = [(0, 0, 1), (1, 0, 1), (0, 1, 1), (1, 1, 0.45), (2, 1, 1), (1, 2, 1), (2, 2, 1)]
    out = []
    for cx, cy, op in cells:
        out.append(
            f'<rect x="{x + cx * (s + g):.1f}" y="{y + cy * (s + g):.1f}" width="{s:.1f}" height="{s:.1f}" rx="{3 * scale:.1f}" fill="{c}" opacity="{op}"/>'
        )
    return "".join(out)


def brand_bar(accent, label):
    return f"""
  {logo_mark(48, 40, 0.9)}
  <text x="118" y="72" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="{INK}">CodeDesignLA</text>
  <rect x="48" y="112" width="72" height="6" rx="3" fill="{accent}"/>
  <text x="48" y="560" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="600" fill="{INK}">{html.escape(label)}</text>
  <text x="752" y="560" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="19" fill="#64748b">codedesignla.com</text>"""


def bars(x, y, widths, color="#cbd5e1", h=13, gap=26):
    return "".join(
        f'<rect x="{x}" y="{y + i * gap}" width="{w}" height="{h}" rx="{h / 2}" fill="{color}"/>'
        for i, w in enumerate(widths)
    )


def mockup(kind, accent, variant):
    """Dibuja el mockup central según el tipo; variant 0..3 cambia composición."""
    flip = variant % 2 == 1
    dark = variant == 3
    panel = "#111827" if dark else "#ffffff"
    line = "#334155" if dark else "#e2e8f0"
    soft = "#1f2937" if dark else "#f1f5f9"
    text = "#f8fafc" if dark else INK
    mx = 150 if not flip else 120
    parts = []

    if kind in ("web", "shop", "google"):
        parts.append(f'<rect x="{mx}" y="150" width="520" height="340" rx="22" fill="{panel}" stroke="{line}" stroke-width="2"/>')
        parts.append(f'<rect x="{mx}" y="150" width="520" height="52" rx="22" fill="{soft}"/>')
        for i, c in enumerate(["#ef4444", "#f59e0b", "#22c55e"]):
            parts.append(f'<circle cx="{mx + 34 + i * 30}" cy="176" r="8" fill="{c}"/>')
        parts.append(f'<rect x="{mx + 150}" y="162" width="300" height="28" rx="14" fill="{panel}"/>')
        parts.append(f'<text x="{mx + 300}" y="182" text-anchor="middle" font-family="Arial" font-size="15" fill="#94a3b8">codedesignla.com</text>')
        if kind == "web":
            parts.append(f'<rect x="{mx + 36}" y="232" width="250" height="34" rx="8" fill="{accent}"/>')
            parts.append(bars(mx + 36, 292, [240, 200, 220], "#94a3b8" if dark else "#cbd5e1"))
            parts.append(f'<rect x="{mx + 36}" y="392" width="130" height="42" rx="21" fill="{INK if not dark else "#f8fafc"}"/>')
            parts.append(f'<rect x="{mx + 330}" y="232" width="154" height="202" rx="16" fill="{accent}" opacity="0.85"/>')
            parts.append(logo_mark(mx + 368, 286, 1.6, dark=False))
        elif kind == "shop":
            for r in range(2):
                for cidx in range(3):
                    x = mx + 36 + cidx * 158
                    y = 232 + r * 128
                    parts.append(f'<rect x="{x}" y="{y}" width="140" height="112" rx="14" fill="{soft}"/>')
                    parts.append(f'<rect x="{x + 16}" y="{y + 14}" width="108" height="52" rx="10" fill="{accent}" opacity="{0.55 + 0.15 * ((r + cidx) % 3)}"/>')
                    parts.append(bars(x + 16, y + 78, [90, 60], "#94a3b8" if dark else "#cbd5e1", h=10, gap=18))
        else:  # google profile
            parts.append(f'<rect x="{mx + 36}" y="232" width="300" height="202" rx="16" fill="{soft}"/>')
            parts.append(f'<path d="M{mx + 36} 330 H{mx + 336} M{mx + 150} 232 V434 M{mx + 250} 232 V434" stroke="{line}" stroke-width="10"/>')
            parts.append(f'<circle cx="{mx + 200}" cy="318" r="30" fill="{accent}"/>')
            parts.append(f'<path d="M{mx + 200} 372 L{mx + 178} 330 H{mx + 222} Z" fill="{accent}"/>')
            parts.append(f'<circle cx="{mx + 200}" cy="318" r="12" fill="#ffffff"/>')
            parts.append(f'<text x="{mx + 368}" y="262" font-family="Arial" font-size="24" font-weight="700" fill="{text}">CodeDesignLA</text>')
            for i in range(5):
                parts.append(f'<text x="{mx + 368 + i * 26}" y="302" font-family="Arial" font-size="26" fill="#f59e0b">★</text>')
            parts.append(bars(mx + 368, 326, [110, 90, 100], "#94a3b8" if dark else "#cbd5e1", h=11, gap=24))

    elif kind == "app":
        for i, dx in enumerate([0, 190]):
            x = 250 + dx
            y = 140 + (24 if i else 0)
            parts.append(f'<rect x="{x}" y="{y}" width="170" height="360" rx="30" fill="{panel}" stroke="{line}" stroke-width="2"/>')
            parts.append(f'<rect x="{x + 55}" y="{y + 14}" width="60" height="10" rx="5" fill="{line}"/>')
            parts.append(logo_mark(x + 22, y + 44, 0.8, dark=not dark))
            parts.append(f'<rect x="{x + 22}" y="{y + 118}" width="126" height="92" rx="16" fill="{accent}" opacity="{0.9 - i * 0.25}"/>')
            parts.append(bars(x + 22, y + 236, [126, 100, 114], "#94a3b8" if dark else "#cbd5e1", h=11, gap=24))
            parts.append(f'<rect x="{x + 22}" y="{y + 316}" width="126" height="34" rx="17" fill="{INK if not dark else "#f8fafc"}"/>')

    elif kind == "logo":
        parts.append(f'<rect x="170" y="150" width="460" height="340" rx="22" fill="{panel}" stroke="{line}" stroke-width="2"/>')
        parts.append(logo_mark(330, 205, 2.6, dark=not dark))
        parts.append(f'<text x="400" y="392" text-anchor="middle" font-family="Arial" font-size="40" font-weight="700" fill="{text}">CodeDesignLA</text>')
        parts.append(f'<rect x="330" y="416" width="140" height="6" rx="3" fill="{accent}"/>')
        for i, c in enumerate([accent, INK, "#94a3b8", "#e2e8f0"]):
            parts.append(f'<circle cx="{310 + i * 58}" cy="458" r="17" fill="{c}"/>')

    elif kind == "social":
        for i in range(3):
            x = 150 + i * 180
            y = 160 + (30 if i == 1 else 0)
            parts.append(f'<rect x="{x}" y="{y}" width="160" height="320" rx="20" fill="{panel}" stroke="{line}" stroke-width="2"/>')
            parts.append(f'<circle cx="{x + 30}" cy="{y + 32}" r="14" fill="{accent}"/>')
            parts.append(bars(x + 54, y + 24, [70], "#94a3b8" if dark else "#cbd5e1", h=11))
            parts.append(f'<rect x="{x + 16}" y="{y + 64}" width="128" height="128" rx="14" fill="{accent}" opacity="{0.55 + i * 0.18}"/>')
            parts.append(logo_mark(x + 52, y + 100, 1.1, dark=False))
            parts.append(bars(x + 16, y + 214, [128, 100, 114], "#94a3b8" if dark else "#cbd5e1", h=11, gap=24))
            parts.append(f'<text x="{x + 16}" y="{y + 306}" font-family="Arial" font-size="20" fill="#ef4444">♥</text>')

    elif kind == "cards":
        parts.append(f'<g transform="rotate(-7 400 320)"><rect x="190" y="215" width="420" height="240" rx="18" fill="{accent}"/></g>')
        parts.append(f'<rect x="190" y="195" width="420" height="240" rx="18" fill="{panel}" stroke="{line}" stroke-width="2"/>')
        parts.append(logo_mark(232, 238, 1.2, dark=not dark))
        parts.append(f'<text x="316" y="272" font-family="Arial" font-size="30" font-weight="700" fill="{text}">CodeDesignLA</text>')
        parts.append(bars(232, 318, [220, 180, 200], "#94a3b8" if dark else "#cbd5e1"))
        parts.append(f'<text x="232" y="414" font-family="Arial" font-size="18" fill="#94a3b8">codedesignla.com</text>')

    elif kind == "interior":
        parts.append(f'<rect x="150" y="150" width="500" height="340" rx="22" fill="{soft}"/>')
        parts.append(f'<rect x="190" y="190" width="170" height="190" rx="10" fill="#bae6fd"/>')
        parts.append(f'<path d="M190 285 H360 M275 190 V380" stroke="#ffffff" stroke-width="8"/>')
        parts.append(f'<rect x="150" y="420" width="500" height="70" fill="{accent}" opacity="0.35"/>')
        parts.append(f'<rect x="400" y="330" width="210" height="70" rx="18" fill="{accent}"/>')
        parts.append(f'<rect x="388" y="292" width="60" height="80" rx="16" fill="{accent}" opacity="0.8"/>')
        parts.append(f'<rect x="562" y="292" width="60" height="80" rx="16" fill="{accent}" opacity="0.8"/>')
        parts.append(f'<circle cx="560" cy="232" r="34" fill="#fde68a"/>')
        parts.append(f'<rect x="440" y="210" width="90" height="70" rx="8" fill="{panel}" stroke="{line}" stroke-width="2"/>')
        parts.append(logo_mark(462, 224, 0.8, dark=not dark))

    elif kind == "flow":
        nodes = [(210, 230), (400, 190), (400, 360), (590, 275)]
        for (x1, y1), (x2, y2) in [(nodes[0], nodes[1]), (nodes[0], nodes[2]), (nodes[1], nodes[3]), (nodes[2], nodes[3])]:
            parts.append(f'<path d="M{x1} {y1} C {x1 + 90} {y1}, {x2 - 90} {y2}, {x2} {y2}" fill="none" stroke="{accent}" stroke-width="5" stroke-dasharray="10 8"/>')
        for i, (x, y) in enumerate(nodes):
            parts.append(f'<rect x="{x - 62}" y="{y - 42}" width="124" height="84" rx="18" fill="{panel}" stroke="{line}" stroke-width="2"/>')
            parts.append(f'<circle cx="{x}" cy="{y - 8}" r="17" fill="{accent}" opacity="{0.6 + i * 0.12}"/>')
            parts.append(bars(x - 34, y + 20, [68], "#94a3b8" if dark else "#cbd5e1", h=10))
        parts.append(logo_mark(368, 252, 1.0, dark=not dark))

    else:  # creative
        parts.append(f'<circle cx="300" cy="300" r="120" fill="{accent}" opacity="0.85"/>')
        parts.append(f'<rect x="390" y="185" width="210" height="210" rx="28" fill="{INK if not dark else "#f8fafc"}" opacity="0.92" transform="rotate(10 495 290)"/>')
        parts.append(f'<path d="M250 440 L400 300 L550 440 Z" fill="{accent}" opacity="0.45"/>')
        parts.append(logo_mark(448, 248, 1.7, dark=dark))
        parts.append(f'<text x="400" y="500" text-anchor="middle" font-family="Arial" font-size="26" font-weight="700" fill="{text}">CodeDesignLA</text>')

    return "".join(parts)


def render(kind, accent, label, variant):
    bg = "#0b1220" if variant == 3 else PAPER
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <rect width="800" height="600" fill="{bg}"/>
  <circle cx="720" cy="60" r="150" fill="{accent}" opacity="0.12"/>
  <circle cx="60" cy="540" r="130" fill="{accent}" opacity="0.10"/>
  {mockup(kind, accent, variant)}
  {brand_bar(accent, label) if variant != 3 else brand_bar_dark(accent, label)}
</svg>
'''


def brand_bar_dark(accent, label):
    return f"""
  {logo_mark(48, 40, 0.9, dark=False)}
  <text x="118" y="72" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="#f8fafc">CodeDesignLA</text>
  <rect x="48" y="112" width="72" height="6" rx="3" fill="{accent}"/>
  <text x="48" y="560" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="600" fill="#f8fafc">{html.escape(label)}</text>
  <text x="752" y="560" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="19" fill="#94a3b8">codedesignla.com</text>"""


def main():
    for folder in ("servicios", "proyectos"):
        os.makedirs(os.path.join(ROOT, folder), exist_ok=True)
    for slug, kind, accent, label in SERVICES:
        for variant in range(4):
            path = os.path.join(ROOT, "servicios", f"{slug}-{variant + 1}.svg")
            with open(path, "w", encoding="utf-8") as f:
                f.write(render(kind, accent, label, variant))
    for slug, kind, accent, label in PROJECTS:
        path = os.path.join(ROOT, "proyectos", f"{slug}.svg")
        with open(path, "w", encoding="utf-8") as f:
            f.write(render(kind, accent, label, 0))
    print(f"Servicios: {len(SERVICES) * 4} mockups · Proyectos: {len(PROJECTS)} mockups")


if __name__ == "__main__":
    main()
