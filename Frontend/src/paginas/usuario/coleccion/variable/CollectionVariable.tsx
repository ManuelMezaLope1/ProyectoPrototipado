// Datos de la página Colecciones. Reemplaza las imágenes por las tuyas.

const u = (id:any, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const COLLECTIONS_INTRO = {
  eyebrow: 'Temporada 2026',
  title: 'Colecciones para cada momento',
  text: 'Descubre selecciones pensadas para combinar fácilmente, renovar tu estilo y vestir a toda la familia.',
};

export const COLLECTIONS_CTA = {
  eyebrow: 'Tu estilo, a tu manera',
  title: 'Encuentra las prendas que hablan de ti.',
  button: { label: 'Ver todo el catálogo', to: '/catalogo' },
};

// Qué productos pertenecen a cada colección (id de producto -> id de colección).
// Se usa en el Catálogo con /catalogo?coleccion=<id>.
export const PRODUCT_COLLECTION = {
  1: 'esenciales-urbanos',
  2: 'esenciales-urbanos',
  3: 'nuevos-comienzos',
  4: 'nuevos-comienzos',
  5: 'neutros-de-temporada',
  6: 'neutros-de-temporada',
  7: 'pequenos-con-estilo',
  8: 'esenciales-urbanos',
};

export const collectionLink = (id:any) => `/catalogo?coleccion=${id}`;