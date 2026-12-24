export interface NavigationItem {
  label: string;
  href: string;
  /** Pink background, used for promotions. */
  highlighted?: boolean;
}

/** Main menu. Static for now: it will come from the catalog and the CMS. */
export const mainNavigation: NavigationItem[] = [
  { label: "Medicamentos", href: "/categorias/medicamentos" },
  { label: "Medicamentos Homeopáticos", href: "/categorias/medicamentos-homeopaticos" },
  { label: "Suplementos Dietarios", href: "/categorias/suplementos-dietarios" },
  { label: "Fitoterapéuticos", href: "/categorias/fitoterapeuticos" },
  { label: "Aromaterapia", href: "/categorias/aromaterapia" },
  { label: "Cosméticos", href: "/categorias/cosmeticos" },
  { label: "Alimentos", href: "/categorias/alimentos" },
  { label: "Promociones", href: "/promociones", highlighted: true },
];
