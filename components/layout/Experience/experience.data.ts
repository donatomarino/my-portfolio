export interface Experience {
  title: string;
  company: string;
  period: string;
  responsabilities: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    title: "Backend Developer",
    company: "UST, Madrid",
    period: "09/2025 - Actualidad",
    responsabilities: [
      "Desarrollé y mantuve funcionalidades backend con Java y Spring Boot en servicios existentes.",
      "Trabajé con APIs REST y documenté su contrato técnico con Swagger/OpenAPI.",
      "Resolví incidencias y corregí errores en servicios en producción.",
      "Realicé pruebas y cambios en bases de datos SQL.",
      "Colaboré con el equipo mediante Git y Jira."
    ]
  },
  {
    title: "Full Stack Developer",
    company: "Dentsu Creative, Madrid",
    period: "03/2025 - 08/2025",
    responsabilities: [
      "Desarrollé interfaces con React, TypeScript y Bootstrap.",
      "Integré el frontend con APIs y desarrollé funcionalidades de gestión y persistencia de datos.",
      "Implementé funcionalidades backend con Laravel: lógica de negocio, rutas y consumo de APIs.",
      "Corregí errores y mantuve la aplicación durante su desarrollo."
    ]
  }
];
