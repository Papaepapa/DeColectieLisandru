// Setările site-ului. Modifică aici; paginile preiau automat valorile.
window.siteConfig = Object.freeze({
  totalBottles: 100,
  totalVines: 100,
  vineSeasonYear: 2027,

  // Datele de contact afișate pe site. Câmpurile lăsate goale ('') nu apar.
  contact: Object.freeze({
    location: 'Izvor · Dolj · Oltenia',
    email: '',
    phone: '',
    instagram: '', // ex: 'https://instagram.com/lisandru.decolectie'
    facebook: ''   // ex: 'https://facebook.com/lisandru.decolectie'
  }),

  supabase: Object.freeze({
    url: 'https://lblfiwlartqjkpkjquqb.supabase.co',
    key: 'sb_publishable_yFf5skpAQs31kDaiq4ya0g_hRgeu0Bs'
  })
});
