/**
 * Datos del negocio que se muestran en el sitio público.
 * Para usar la plataforma con otro salón o barbería, cambia solo este archivo
 * (o define las variables VITE_BUSINESS_* en .env).
 */
const env = import.meta.env;

export const business = {
  name: env.VITE_BUSINESS_NAME || 'Barbería Los Diques',
  shortName: env.VITE_BUSINESS_SHORT || 'Los Diques',
  tagline: 'Donde el estilo se encuentra con la tradición',
  city: env.VITE_BUSINESS_CITY || 'Cartago, Costa Rica',
  whatsapp: env.VITE_BUSINESS_WHATSAPP || '50670469306',
  phoneLabel: env.VITE_BUSINESS_PHONE || '+506 7046-9306',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.8876513639387!2d-84.10931492570637!3d9.943776974155692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0fb4b6aec1c15%3A0x1c0eadd6535a7b76!2sBarber%C3%ADa%20Los%20Diques!5e0!3m2!1ses!2scr!4v1709866547943!5m2!1ses!2scr',
  /** Días de la semana con 0 = domingo. */
  hours: [{ days: [0, 1, 2, 3, 4], label: 'Domingo a jueves', open: '08:30', close: '17:30' }],
  slotMinutes: 45,
  barbers: ['Daniel'],
  services: [
    {
      id: 'corte',
      name: 'Corte clásico',
      price: 20,
      minutes: 45,
      description: 'Corte tradicional con acabado profesional.',
      includes: ['Consulta personalizada', 'Lavado de cabello', 'Corte y estilizado', 'Acabado con productos premium'],
    },
    {
      id: 'barba',
      name: 'Arreglo de barba',
      price: 15,
      minutes: 30,
      description: 'Perfilado y arreglo completo de barba.',
      includes: ['Limpieza facial', 'Perfilado de barba', 'Tratamiento hidratante', 'Aceites especiales'],
    },
    {
      id: 'combo',
      name: 'Corte + barba',
      price: 30,
      minutes: 75,
      description: 'El servicio completo para un look impecable.',
      includes: ['Corte de cabello', 'Arreglo de barba', 'Tratamiento facial', 'Productos premium'],
      featured: true,
    },
  ],
  reasons: [
    { title: 'Experiencia', text: 'Más de 10 años en el oficio.' },
    { title: 'Calidad', text: 'Productos premium y atención personalizada.' },
    { title: 'Puntualidad', text: 'Respetamos tu tiempo: llegas, te atendemos.' },
  ],
  gallery: Array.from({ length: 21 }, (_, i) => `img/galeria/corte-${i + 1}.webp`),
};

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const whatsappLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
