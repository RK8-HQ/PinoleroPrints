export interface Product {
  slug: string;
  nombre: string;
  alt: string;
  resumen: string;
  descripcion: string[];
  detalles: { titulo: string; texto: string }[];
  faq: { pregunta: string; respuesta: string }[];
}

// Las imágenes se inyectan desde las páginas para evitar
// problemas de resolución con barrel files y Astro assets.
export const PRODUCTS: Product[] = [
  {
    slug: "camisetas",
    nombre: "Camisetas",
    alt: "Mujer modelando camiseta negra con una imagen de una mano de esqueleto",
    resumen:
      "Camisetas personalizadas con impresión DTF, sublimación o bordado para personas, equipos y marcas en Nicaragua. Cotiza cantidad, talla y diseño por WhatsApp.",
    descripcion: [
      "Las camisetas personalizadas son la forma más directa de llevar una idea, un logo o un diseño a la calle. En PinoleroPrints producimos camisetas para uso personal, uniformes de trabajo, equipos, eventos y marcas que quieren una prenda con identidad propia. Cada pedido se revisa antes de imprimir para comprobar la resolución del arte, la ubicación del diseño y la compatibilidad con la técnica elegida.",
      "Trabajamos con distintas técnicas según el resultado que buscas. La impresión DTF es la opción habitual para diseños a color sobre prendas claras u oscuras: permite detalles finos, degradados y colores intensos con buena durabilidad al lavado. La sublimación se usa cuando la prenda y el acabado lo permiten, integrando la tinta en la fibra para un tacto más suave. El bordado es la alternativa para logos corporativos y uniformes que necesitan relieve y resistencia.",
      "Puedes enviarnos tu arte terminado o pedirnos que lo adaptemos desde una referencia, un logo o una idea. También te orientamos sobre el tamaño del diseño, la zona de impresión y los formatos de archivo que funcionan mejor. Si no sabes qué técnica conviene, escríbenos con el diseño y la cantidad: te recomendamos la opción más adecuada y te cotizamos el pedido.",
    ],
    detalles: [
      {
        titulo: "Formatos y preparación del arte",
        texto:
          "Recomendamos archivos PNG con fondo transparente o PDF vectorial, en alta resolución y al tamaño real de impresión. Si tu imagen es una fotografía o un dibujo en baja resolución, revisamos si se puede adaptar antes de producir. En diseños con texto, verifica la ortografía y envíanos las fuentes si quieres que las adaptemos.",
      },
      {
        titulo: "Tallas, colores y zonas de impresión",
        texto:
          "Las tallas y los colores disponibles dependen de la prenda y del inventario del momento; confírmalos al cotizar. Podemos imprimir en el frente, la espalda, las mangas o una combinación de zonas. Si el diseño va en varias partes de la camiseta, indícalo en el mensaje para que la cotización incluya todas las impresiones.",
      },
      {
        titulo: "Cuidados de la prenda",
        texto:
          "Para conservar la impresión, lava la camiseta del lado reverso con agua fría o tibia, evita blanqueadores y no plancha directamente sobre el diseño. El bordado y la sublimación resisten bien el uso diario; la impresión DTF mantiene mejor sus colores si se siguen estas recomendaciones.",
      },
      {
        titulo: "Pedidos para negocios y eventos",
        texto:
          "Si necesitas camisetas para un equipo, un negocio o un evento, dinos la cantidad estimada, las tallas y si cada persona llevará un nombre o número distinto. Eso nos permite cotizar el trabajo completo y avisarte si hay variables que afectan el precio o el tiempo de producción.",
      },
    ],
    faq: [
      {
        pregunta: "¿Cuánto cuesta una camiseta personalizada?",
        respuesta:
          "El precio depende de la cantidad, la técnica, las zonas de impresión y la prenda. Escríbenos con esos datos y te enviamos una cotización.",
      },
      {
        pregunta: "¿Pueden imprimir mi propio diseño?",
        respuesta:
          "Sí. Puedes enviar un archivo terminado o una referencia para que lo adaptemos. Revisamos la resolución antes de producir.",
      },
      {
        pregunta: "¿Cuál es la cantidad mínima?",
        respuesta:
          "El mínimo depende de la técnica y de la prenda. Consúltanos al cotizar; para pedidos pequeños te indicamos la mejor opción.",
      },
      {
        pregunta: "¿Cuánto tarda el pedido?",
        respuesta:
          "El tiempo se confirma según la cantidad y la técnica al momento de la cotización.",
      },
    ],
  },
  {
    slug: "tote-bags",
    nombre: "Tote Bags",
    alt: "Hombre posando extendiendo la mano con un Tote Bag de color negro y mostaza",
    resumen:
      "Tote bags personalizadas para regalos, marcas y eventos en Nicaragua. Imprimimos tu diseño o logo sobre bolsas de tela, a una o ambas caras.",
    descripcion: [
      "Las tote bags son un producto práctico y muy visible: se usan para las compras, para el día a día y como parte de la imagen de una marca. En PinoleroPrints personalizamos bolsas de tela con diseños, logos, ilustraciones y mensajes, tanto para uso personal como para negocios, eventos y campañas.",
      "La superficie de la bolsa permite diseños de gran formato con buena definición. Podemos imprimir en una o ambas caras y combinar el arte con texto. Antes de producir revisamos el tamaño y la ubicación del diseño para que no quede demasiado cerca de las costuras o de las asas.",
      "Envíanos tu archivo o cuéntanos la idea. Si es para un evento o una marca, indícanos la cantidad estimada y si necesitas un diseño por bolsa o uno igual para todas. Con esos datos te recomendamos la técnica de impresión y te cotizamos el trabajo.",
    ],
    detalles: [
      {
        titulo: "Preparación del diseño",
        texto:
          "Para ilustraciones y logos funcionan mejor los archivos PNG con fondo transparente o los PDF vectoriales. Si el diseño tiene detalles muy finos o texto pequeño, revisamos que se mantenga legible una vez impreso sobre la tela.",
      },
      {
        titulo: "Tamaño y zonas de impresión",
        texto:
          "Podemos imprimir en el frente, en la espalda o en ambas caras. Indícanos si quieres que el diseño ocupe gran parte de la bolsa o si prefieres una imagen más pequeña y centrada; también dinos si lleva texto adicional.",
      },
      {
        titulo: "Regalos, marcas y eventos",
        texto:
          "Las tote bags funcionan bien como regalo corporativo, packaging de una tienda o recuerdo de un evento. Si vas a repartirlas entre varias personas, dinos la cantidad y si cada bolsa tendrá un nombre o diseño distinto.",
      },
      {
        titulo: "Cuidados de la bolsa",
        texto:
          "Lava la bolsa a mano o en ciclo suave con agua fría y seca al aire. Evita el contacto directo de la plancha con la impresión para conservar los colores y la definición del diseño.",
      },
    ],
    faq: [
      {
        pregunta: "¿Se pueden imprimir tote bags de ambos lados?",
        respuesta:
          "Sí. Indícanos qué diseño va en cada cara y te cotizamos las dos impresiones.",
      },
      {
        pregunta: "¿Hacen tote bags para eventos o empresas?",
        respuesta:
          "Sí. Cuéntanos la cantidad estimada y si todas llevarán el mismo diseño para recibir una cotización.",
      },
      {
        pregunta: "¿Puedo enviar una foto como diseño?",
        respuesta:
          "Sí, siempre que tenga suficiente resolución. Revisamos el archivo antes de imprimir y te avisamos si necesita adaptación.",
      },
    ],
  },
  {
    slug: "mugs",
    nombre: "Mugs",
    alt: "Mug de cerámica con la imagen del guardabarranco",
    resumen:
      "Tazas personalizadas con sublimación para regalos, oficinas y marcas en Nicaragua. Diseños a todo color, duraderos y listos para usar.",
    descripcion: [
      "Una taza personalizada es un regalo útil y un detalle que se ve todos los días. En PinoleroPrints personalizamos mugs de cerámica con diseños propios, logos, nombres, frases e ilustraciones para personas, equipos de trabajo y marcas.",
      "La sublimación permite reproducir colores continuos, degradados y fotografías directamente sobre la superficie de la taza. La tinta queda integrada en el recubrimiento, por lo que el resultado no se descascara como una calcomanía y mantiene el acabado brillante de la cerámica.",
      "Envíanos el diseño que quieres o cuéntanos la idea y lo adaptamos al formato de la taza. Si es un regalo, podemos incluir nombres o mensajes distintos por taza: dinos cuántas necesitas y qué texto llevará cada una para cotizar el pedido completo.",
    ],
    detalles: [
      {
        titulo: "Diseño y resolución",
        texto:
          "Los archivos PNG con fondo transparente y las imágenes de alta resolución dan mejores resultados. Si vas a usar una foto, envíanos el archivo original sin recortar para que podamos ajustar la composición a la taza.",
      },
      {
        titulo: "Diseño en una o ambas caras",
        texto:
          "Podemos imprimir en una cara o en ambas. Si la taza se va a usar en una oficina o como regalo, dinos desde dónde se verá el diseño para colocarlo en la posición correcta.",
      },
      {
        titulo: "Tazas para regalos y empresas",
        texto:
          "Las tazas personalizadas funcionan bien como regalo individual, detalle para empleados o merchandise de una marca. Para pedidos con nombres distintos, envíanos la lista de textos junto con el diseño base.",
      },
      {
        titulo: "Cuidados y lavado",
        texto:
          "Lava la taza con agua tibia y jabón suave. Evita estropajos abrasivos y el microondas si el modelo no está indicado para ese uso. Con estos cuidados, la impresión conserva sus colores por mucho más tiempo.",
      },
    ],
    faq: [
      {
        pregunta: "¿Se pueden imprimir fotografías en las tazas?",
        respuesta:
          "Sí. La sublimación reproduce fotografías y degradados a todo color. Envíanos la imagen original para revisar su resolución.",
      },
      {
        pregunta: "¿Puedo poner un nombre distinto en cada taza?",
        respuesta:
          "Sí. Manda la lista de nombres o mensajes junto con el diseño y te cotizamos el pedido con las personalizaciones.",
      },
      {
        pregunta: "¿La impresión se pela con el uso?",
        respuesta:
          "La sublimación integra la tinta en el recubrimiento de la taza, por lo que no se descascara como una calcomanía.",
      },
    ],
  },
];
