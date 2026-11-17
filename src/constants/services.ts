export interface Service {
  nombre: string;
  descripcion: string;
}

export const SERVICES: Service[] = [
  {
    nombre: "Sublimación",
    descripcion:
      "Personalización de tazas, camisetas y artículos promocionales con acabados duraderos.",
  },
  {
    nombre: "Impresión DTF",
    descripcion:
      "Impresión textil de alta calidad para prendas con colores vibrantes y resistentes.",
  },
  {
    nombre: "Bordado",
    descripcion:
      "Bordados profesionales para uniformes, gorras y prendas corporativas.",
  },
  {
    nombre: "Grabado Láser",
    descripcion:
      "Grabados precisos y personalizados en madera, acrílico, metal y otros materiales.",
  },
];

// Los servicios de marca se muestran aparte: no son producción de productos.
export const BUSINESS_SERVICES: Service[] = [
  {
    nombre: "Diseño Gráfico",
    descripcion:
      "Diseños creativos para marcas, publicidad y material promocional.",
  },
  {
    nombre: "Personalización Empresarial",
    descripcion:
      "Soluciones personalizadas para fortalecer la identidad visual de tu empresa.",
  },
];

// Pasos 4 y 5 redactados de forma provisional: confirmar con la encargada.
export const BUSINESS_STEPS = [
  {
    titulo: "Contanos tu marca",
    texto: "Qué hacés, a quién vendés y qué necesitás resolver.",
  },
  {
    titulo: "Definimos el alcance",
    texto: "Diseño, productos o ambos: lo armamos a tu medida.",
  },
  {
    titulo: "Te pasamos la propuesta",
    texto: "Con los datos confirmados, la charlamos por WhatsApp.",
  },
  {
    titulo: "Preparamos tu pedido",
    texto: "Con el diseño aprobado, preparamos los archivos y producimos cada pieza con la técnica que mejor se ajuste.",
  },
  {
    titulo: "Coordinamos la entrega",
    texto: "Al terminar, nos ponemos en contacto para acordar contigo cómo recibir tu pedido.",
  },
];
