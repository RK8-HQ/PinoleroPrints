export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Empresas", href: "/servicios-empresas/" },
  { label: "FAQ", href: "/faq" },
  { label: "Cotizar", href: "#cotizar" },
];

// Las páginas secundarias necesitan las anclas relativas a la home.
export const INNER_NAV_LINKS: NavLink[] = NAV_LINKS.map((link) => ({
  ...link,
  href: link.href.startsWith("#") ? `/${link.href}` : link.href,
}));