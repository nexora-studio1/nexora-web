// ============================================================
//  TEXTOS Y WHATSAPP DE LA WEB
//  Este es el único archivo que necesitás tocar para cambiar
//  textos o el número. Cambiá solo lo que está entre comillas.
// ============================================================

// Número con código de país, sin "+", espacios ni guiones.
// Argentina: 549 + código de área + número. Ejemplo: 5491122334455
const whatsappNumero = '5492914164555';
const whatsappMensaje = 'Hola NEXORA, quiero info sobre una web para mi negocio';

// Esto arma el link solo. No hace falta tocarlo.
export const whatsappUrl = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(whatsappMensaje)}`;

export const site = {
  marca: 'NEXORA',
  nombreCompleto: 'NEXORA CREATIVE STUDIO',

  // Lo que se ve en Google y en la pestaña del navegador
  seo: {
    titulo: 'NEXORA Creative Studio | Webs para negocios',
    descripcion:
      'Diseñamos webs rápidas y modernas para que tu negocio consiga clientes por WhatsApp.',
    // Describe la imagen que aparece al compartir el link (public/compartir.jpg)
    imagenAlt: 'Logo de NEXORA Creative Studio con la frase: Tu negocio merece una web que venda',
  },

  pagina404: {
    seoTitulo: 'Página no encontrada | NEXORA Creative Studio',
    seoDescripcion: 'Esta página no existe. Volvé al inicio de NEXORA Creative Studio.',
    titulo: 'Esta página no existe',
    texto: 'Puede que el link esté mal escrito o que la página ya no esté.',
    boton: 'Volver al inicio',
  },

  // Texto de los botones de contacto
  botonContacto: 'Quiero mi web',

  menu: [
    { texto: 'Servicios', link: '#servicios' },
    { texto: 'Portfolio', link: '#portfolio' },
    { texto: 'Proceso', link: '#proceso' },
    { texto: 'Preguntas', link: '#preguntas' },
  ],

  hero: {
    titulo: 'Tu negocio merece una web que venda',
    subtitulo:
      'Diseñamos páginas web modernas, rápidas y adaptadas a celulares para que tu negocio muestre lo que ofrece y reciba consultas por WhatsApp.',
    botonSecundario: 'Ver ejemplos',
  },

  servicios: {
    titulo: 'Servicios',
    lista: [
      {
        nombre: 'Landing Page',
        descripcion: 'Una sola página, directa, pensada para que quien entra te escriba.',
        ideal: 'Para promocionar un servicio, un curso o un lanzamiento.',
      },
      {
        nombre: 'Web para tu negocio',
        descripcion: 'Qué hacés, dónde estás, tus horarios y cómo contactarte, todo en un solo lugar.',
        ideal: 'Para locales, profesionales y emprendimientos.',
      },
      {
        nombre: 'Catálogo digital',
        descripcion: 'Mostrá tus productos con fotos y precios, y recibí los pedidos directo por WhatsApp, sin complicaciones.',
        ideal: 'Para marcas que quieren vender todos los días.',
      },
    ],
  },

  // Marcas, direcciones, precios y horarios INVENTADOS: son conceptos demo, no clientes.
  portfolio: {
    titulo: 'Portfolio',
    intro:
      'Tres ideas de diseño para mostrarte cómo podría verse tu web. Son conceptos propios, no trabajos para clientes: las marcas, los precios y los horarios son de ejemplo.',
    etiqueta: 'Concepto Demo',
    proyectos: [
      {
        estilo: 'barberia',
        rubro: 'Barbería',
        descripcion: 'Turnos a un toque y los servicios a la vista.',
        marca: 'FILO',
        direccion: 'filo-barberia.com',
        foto: '/portfolio/filo-barberia.webp',
        fotoAlt: 'Barbero cortándole el pelo con tijera y peine a un cliente con barba',
        menu: ['Servicios', 'Turnos', 'Contacto'],
        titulo: 'Corte. Barba. Listo.',
        items: [
          { nombre: 'Corte', precio: '$15.000', foto: '', fotoAlt: '' },
          { nombre: 'Barba', precio: '$10.000', foto: '', fotoAlt: '' },
          { nombre: 'Corte + barba', precio: '$22.000', foto: '', fotoAlt: '' },
        ],
        boton: 'Reservar turno',
        horario: 'Mar a sáb, 10 a 20 h',
      },
      {
        estilo: 'restaurante',
        rubro: 'Restaurante',
        descripcion: 'La carta siempre a mano y reservas por WhatsApp.',
        marca: 'Brasa',
        direccion: 'brasa-restaurante.com',
        foto: '/portfolio/brasa-restaurante.webp',
        fotoAlt: 'Plato de entraña a la parrilla con papas fritas y perejil sobre una mesa de madera',
        menu: ['Carta', 'Reservas', 'Dónde estamos'],
        titulo: 'Fuego lento, mesa larga',
        items: [
          { nombre: 'Entraña con papas', precio: '$29.000', foto: '', fotoAlt: '' },
          { nombre: 'Ojo de bife', precio: '$32.000', foto: '', fotoAlt: '' },
          { nombre: 'Provoleta a la brasa', precio: '$14.000', foto: '', fotoAlt: '' },
        ],
        boton: 'Ver la carta',
        horario: 'Mar a dom, 20 a 00 h',
      },
      {
        estilo: 'ropa',
        rubro: 'Tienda de ropa',
        descripcion: 'Un catálogo que se recorre como una vidriera.',
        marca: 'OTRA',
        direccion: 'otra-ropa.com',
        foto: '/portfolio/otra-ropa.webp',
        fotoAlt: 'Hombre joven con un buzo claro con capucha, al aire libre',
        menu: ['Buzos', 'Remeras', 'Pedidos'],
        titulo: 'Nueva temporada',
        items: [
          { nombre: 'Buzo Arena', precio: '$65.000', foto: '/portfolio/otra-buzo-arena.webp', fotoAlt: 'Persona con un buzo color arena con capucha y anteojos de sol' },
          { nombre: 'Buzo Cacao', precio: '$68.000', foto: '/portfolio/otra-buzo-cacao.webp', fotoAlt: 'Persona con un buzo marrón cacao con la capucha puesta' },
        ],
        boton: 'Ver todo',
        horario: 'Lun a sáb, 10 a 20 h',
      },
    ],
  },

  proceso: {
    titulo: 'Proceso',
    pasos: [
      { titulo: 'Hablamos por WhatsApp', texto: 'Nos contás qué hacés y qué necesitás.' },
      { titulo: 'Diseñamos tu propuesta', texto: 'Preparamos una idea pensada para tu negocio.' },
      { titulo: 'Revisamos juntos', texto: 'La ves, nos decís qué cambiar y la ajustamos.' },
      { titulo: 'Tu web online', texto: 'La publicamos y queda lista para compartir.' },
    ],
  },

  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      {
        pregunta: '¿Cuánto cuesta una página web?',
        respuesta:
          'El precio depende del tipo de página, sus secciones y las funcionalidades que necesite tu negocio. Contactanos por WhatsApp y te preparamos un presupuesto a medida.',
      },
      {
        pregunta: '¿Cuánto tiempo tarda el desarrollo?',
        respuesta:
          'Depende de la complejidad del proyecto y de la rapidez con la que recibamos el material necesario. Al empezar te decimos el plazo estimado.',
      },
      {
        pregunta: '¿Tengo que proporcionar las fotos y los textos?',
        respuesta: 'Podés proporcionarlos o podemos ayudarte a organizar el contenido necesario para tu web.',
      },
      {
        pregunta: '¿Necesito pagar dominio y hosting?',
        respuesta:
          'Son servicios externos que se presupuestan por separado según lo que necesite tu proyecto. Te ayudamos a elegir las opciones adecuadas y nos encargamos de la configuración.',
      },
      {
        pregunta: '¿Puedo modificar mi web después de publicarla?',
        respuesta:
          'Sí. Podemos presupuestar modificaciones y ofrecer mantenimiento opcional para que tu web siempre esté actualizada.',
      },
    ],
  },

  cta: {
    titulo: '¿Listo para tener tu web?',
    texto: 'Escribinos y contanos sobre tu negocio.',
    boton: 'Hablemos por WhatsApp',
  },
};
