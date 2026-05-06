const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api';
const BACKEND_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3002';

// ── Productos ──────────────────────────────────────────

export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error('Error al obtener productos');
  return res.json();
};

export const getActiveProducts = async () => {
  const res = await fetch(`${BASE_URL}/products/active`);
  if (!res.ok) throw new Error('Error al obtener productos activos');
  return res.json();
};

export const searchProducts = async (query) => {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Error al buscar productos');
  return res.json();
};

export const createProduct = async (data) => {
  const res = await fetch(`${BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear producto');
  return res.json();
};

export const updateProduct = async (id, data) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al actualizar producto');
  return res.json();
};

export const toggleProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}/toggle`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Error al cambiar estado del producto');
  return res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Error al eliminar producto');
  return res.json();
};

// ── Categorías ─────────────────────────────────────────

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error('Error al obtener categorías');
  return res.json();
};

export const createCategory = async (data) => {
  const res = await fetch(`${BASE_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear categoría');
  return res.json();
};

export const updateCategory = async (id, data) => {
  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al actualizar categoría');
  return res.json();
};

export const deleteCategory = async (id) => {
  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Error al eliminar categoría');
  return res.json();
};

// ── Testimonios ────────────────────────────────────────

export const getTestimonials = async () => {
  const res = await fetch(`${BASE_URL}/testimonials`);
  if (!res.ok) throw new Error('Error al obtener testimonios');
  return res.json();
};

export const createTestimonial = async (formData) => {
  const res = await fetch(`${BASE_URL}/testimonials`, {
    method: 'POST',
    body: formData, // Enviar FormData directamente (incluye la imagen)
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al enviar testimonial');
  }
  return res.json();
};

// Funciones para admin
export const getAllTestimonials = async () => {
  const res = await fetch(`${BASE_URL}/testimonials/admin`);
  if (!res.ok) throw new Error('Error al obtener todos los testimonios');
  return res.json();
};

export const approveTestimonial = async (id) => {
  const res = await fetch(`${BASE_URL}/testimonials/${id}/approve`, {
    method: 'PUT',
  });
  if (!res.ok) throw new Error('Error al aprobar testimonial');
  return res.json();
};

export const deleteTestimonial = async (id) => {
  const res = await fetch(`${BASE_URL}/testimonials/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Error al eliminar testimonial');
  return res.json();
};

// ── Upload de imágenes ───────────────────────────────────

export const uploadProductImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const res = await fetch(`${BASE_URL}/products/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Error al subir imagen');
  return res.json();
};

export { BACKEND_URL };

