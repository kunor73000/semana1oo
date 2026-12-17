export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de Paja Toquilla",
    categoria: "Tejidos",
    precio: 45.0,
    destacado: true,
    descripcion: "Tejido a mano por artesanos de Cuenca y Sígsig.",
    imagen: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=600"
  },
  {
    id: 2,
    nombre: "Vasija de Cerámica Negra",
    categoria: "Cerámica",
    precio: 28.5,
    destacado: true,
    descripcion: "Cerámica tradicional bruñida de Chordeleg.",
    imagen: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600"
  },
  {
    id: 3,
    nombre: "Poncho de Lana de Oveja",
    categoria: "Textiles",
    precio: 65.0,
    destacado: true,
    descripcion: "Teñido con tintes naturales de la región austral.",
    imagen: "https://images.unsplash.com/photo-1544441893-675973e31985?w=600"
  },
  {
    id: 4,
    nombre: "Aretes de Filigrana en Plata",
    categoria: "Joyería",
    precio: 38.0,
    destacado: false,
    descripcion: "Trabajo fino en hilos de plata elaborado en Chordeleg.",
    imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600"
  }
];

export const categorias = [...new Set(productos.map((p) => p.categoria))];
