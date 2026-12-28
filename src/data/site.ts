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
      'Diseño webs rápidas y modernas para que tu negocio consiga clientes por WhatsApp.',
  },

  // Texto de los botones de contacto
  botonContacto: 'Quiero mi web',

  menu: [
    { texto: 'Servicios', link: '#servicios' },
    { texto: 'Portfolio', link: '#portfolio' },
    { texto: 'Proceso', link: '#proceso' },
  ],

  hero: {
    titulo: 'Tu negocio merece una web que venda',
    subtitulo: 'Webs rápidas y modernas para que tus clientes te encuentren y te escriban por WhatsApp.',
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
        nombre: 'Tienda online',
        descripcion: 'Tus productos ordenados y fáciles de comprar desde el celular.',
        ideal: 'Para marcas que quieren vender todos los días.',
      },
    ],
  },

  portfolio: {
    titulo: 'Portfolio',
    intro: 'Tres ideas de diseño para mostrarte cómo podría verse tu web. Son conceptos propios, no trabajos para clientes.',
    etiqueta: 'Concepto Demo',
    barberia: {
      rubro: 'Barbería',
      descripcion: 'Turnos a un toque y los servicios a la vista.',
      demo: { marca: 'Filo', titulo: 'Corte. Barba. Listo.', boton: 'Reservar turno' },
    },
    restaurante: {
      rubro: 'Restaurante',
      descripcion: 'La carta siempre a mano y reservas por WhatsApp.',
      demo: { marca: 'Brasa', titulo: 'Fuego lento, mesa larga', boton: 'Ver la carta' },
    },
    ropa: {
      rubro: 'Tienda de ropa',
      descripcion: 'Un catálogo que se recorre como una vidriera.',
      demo: { marca: 'Otra', titulo: 'Nueva temporada', boton: 'Ver todo' },
    },
  },

  proceso: {
    titulo: 'Proceso',
    pasos: [
      { titulo: 'Hablamos por WhatsApp', texto: 'Me contás qué hacés y qué necesitás.' },
      { titulo: 'Diseño tu propuesta', texto: 'Preparo una idea pensada para tu negocio.' },
      { titulo: 'Revisamos juntos', texto: 'La ves, me decís qué cambiar y la ajusto.' },
      { titulo: 'Tu web online', texto: 'La publico y queda lista para compartir.' },
    ],
  },

  cta: {
    titulo: '¿Listo para tener tu web?',
    texto: 'Escribime y contame sobre tu negocio.',
    boton: 'Hablemos por WhatsApp',
  },
};
