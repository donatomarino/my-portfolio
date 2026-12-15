export interface Project {
  title: string;
  img: string;
  desc: string;
  stack?: string[];
  links: { label: string; url: string, styles: string }[];
}

export const projects: Project[] = [
  {
    title: 'ExpenseTracker',
    img: '/projects/expense-tracker-img.png',
    desc: 'Aplicación de gestión financiera desarrollada con React y TypeScript que permite registrar ingresos y gastos, consultar saldos y controlar presupuestos mensuales.',
    stack: ['React', 'TypeScript', 'Bootstrap', 'Java', 'Spring Boot', 'Postgresql', 'Docker'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/expenseTracker-front', styles: 'bg-secondary text-background' },
      { label: 'Backend', url: 'https://github.com/donatomarino/expenseTracker-back_spring', styles: 'border-2 border-secondary text-secondary' },
      { label: 'Despliegue', url: 'https://expense-tracker-front-ze25.vercel.app', styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
  {
    title: 'DMusic',
    img: '/projects/dmusic-img.png',
    desc: 'Proyecto final de DAW: biblioteca musical desarrollada con React, TypeScript y Laravel que permite buscar, reproducir y guardar música en una biblioteca personal.',
    stack: ['React', 'Typescript', 'Laravel', 'Postgresql', 'Docker'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/dmusic-front', styles: 'bg-secondary text-background' },
      { label: 'Backend', url: 'https://github.com/donatomarino/dmusic-back', styles: 'border-2 border-secondary text-secondary' },
      { label: 'Despliegue', url: 'https://dmusic-front.vercel.app/', styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
  {
    title: 'Restaurantes API',
    img: '/projects/restaurants-api-img.png',
    desc: 'API REST desarrollada con Laravel y React para gestionar restaurantes, con autenticación Sanctum, documentación Swagger, tests PHPUnit y despliegue con Docker.',
    stack: ['React', 'Typescript', 'Laravel', 'Postgresql', 'Docker'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/restaurantsapi-front', styles: 'bg-secondary text-background' },
      { label: 'Backend', url: 'https://github.com/donatomarino/restaurantsapi-back', styles: 'border-2 border-secondary text-secondary' },
      { label: 'Despliegue', url: 'https://restaurantsapi-front.vercel.app/', styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
  {
    title: 'Tienda Pokemon',
    img: '/projects/tienda-img.png',
    desc: 'Aplicación desarrollada con React que consume una API externa para mostrar Pokémon y gestionar un carrito de compra con cantidades modificables.',
    stack: ['React', 'Javascript'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/TiendaPokemons', styles: 'bg-secondary text-background' },
      { label: 'Despliegue', url: 'https://tienda-pokemons.vercel.app/', styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
  {
    title: 'Quiz Halloween',
    img: '/projects/quiz-img.png',
    desc: 'Proyecto desarrollado con HTML y JavaScript que permite responder cuestionarios temáticos de 10 preguntas y consultar estadísticas de resultados.',
    stack: ['HTML', 'CSS', 'Javascript'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/QuizHalloween', styles: 'bg-secondary text-background' },
      { label: 'Despliegue', url: "https://quizhalloween.vercel.app/", styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
  {
    title: 'Piedra - Papel - Tijera',
    img: '/projects/juego-img.png',
    desc: 'Proyecto básico de JavaScript. El usuario puede jugar contra la computadora en el clásico juego de piedra, papel o tijera. Se muestra el historial de partidas y el resultado final.',
    stack: ['HTML', 'CSS', 'Javascript'],
    links: [
      { label: 'Frontend', url: 'https://github.com/donatomarino/Juego_PiedraPapelTijera', styles: 'bg-secondary text-background' },
      { label: 'Despliegue', url: 'https://juego-piedra-papel-tijera-seven.vercel.app/', styles: 'border-2 border-foreground/30 text-foreground' },
    ],
  },
]