export interface HeroLink {
  name: string;
  href: string;
  download?: boolean;
  styles: string;
}

export const HEROLINKS: HeroLink[] = [
  { name: 'Ver Proyectos', href: '#projects', styles: 'bg-secondary text-background' },
  { name: 'Descargar CV', href: 'CV_DonatoMarino.pdf', download: true, styles: 'border-2 border-secondary text-secondary' },
  { name: 'Contactame', href: '#contact', styles: 'border-2 border-foreground/30 text-foreground' }
];