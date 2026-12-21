// Datos de contacto y enlaces. Los marcados como PENDIENTE son de ejemplo hasta tener los reales.
export const site = {
  name: 'The English Code IT',
  instagram: 'https://www.instagram.com/theenglishcode.it/',
  instagramHandle: '@theenglishcode.it',
  // Link real de su bio de Instagram (evento "Asesoría gratuita para mejorar tu inglés IT", 40 min, Google Meet).
  // El calendario se muestra dentro de la página (sección #asesoria). Cómo cambiarlo: CALENDLY.md.
  // Para probar con otro Calendly sin tocar el código: PUBLIC_CALENDLY_URL en .env (ver CALENDLY.md).
  calendly: import.meta.env.PUBLIC_CALENDLY_URL || 'https://calendly.com/theenglishcode-it/asesorias',
  // Todos los botones de "Agendá" bajan acá, al calendario integrado.
  agenda: '#asesoria',
  // WhatsApp de Tati y Vicky: +54 9 11 2294-2976 (formato wa.me: país + 9 + área + número, solo dígitos).
  // Un solo mensaje para todos los botones. Sin emojis: WhatsApp Web/Desktop los rompe (�) en el texto precargado de wa.me.
  whatsapp: `https://wa.me/5491122942976?text=${encodeURIComponent('Hola! Me gustaría consultarles sobre el programa T-TECH')}`,
  signature: 'Speak Smart. Work Global.'
};

export const nav = [
  { href: '#metodo', label: 'El método' },
  { href: '#programas', label: 'Programas' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#nosotras', label: 'Nosotras' }
];
