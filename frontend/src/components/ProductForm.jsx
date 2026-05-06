import { useEffect, useState } from 'react';
import { getCategories, createProduct, updateProduct, uploadProductImage, BACKEND_URL } from '../services/api';

export default function ProductForm({ product, onSuccess, onCancel }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    description: '',
    imageUrl: '',
    price: '',
    oldPrice: '',
    categoryId: '',
    catalog: '',
    active: false,
    featured: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        description: product.description || '',
        imageUrl: product.imageUrl || '',
        price: product.price || '',
        oldPrice: product.oldPrice || '',
        categoryId: product.categoryId || '',
        catalog: product.catalog || '',
        active: product.active ?? false,
        featured: product.featured ?? false,
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const { imageUrl } = await uploadProductImage(file);
      setForm((prev) => ({ ...prev, imageUrl }));
    } catch (error) {
      setError('Error al subir la imagen');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price) {
      setError('El nombre y el precio son obligatorios');
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (product) {
        await updateProduct(product.id, form);
      } else {
        await createProduct(form);
      }
      onSuccess();
    } catch (e) {
      setError('Error al guardar el producto');
    } finally {
      setSaving(false);
    }
  };

  const field = (label, name, type = 'text', placeholder = '') => (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
      />
    </div>
  );

  return (
    <div>
      {field('Nombre del producto *', 'name', 'text', 'Ej: Heladera No Frost 400L')}

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Categoría</label>
        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
        >
          <option value="">— Sin categoría —</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {field('Código de catálogo', 'catalog', 'text', 'CAT-001')}

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Descripción del producto..."
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
        />
      </div>

      {field('Precio actual *', 'price', 'number', '850000')}
      {field('Precio anterior (tachado)', 'oldPrice', 'number', '1100000')}

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Imagen del producto</label>
        <div className="space-y-2">
          <input
            type="url"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">o subir archivo:</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageUpload}
              disabled={uploading}
              className="text-sm"
            />
            {uploading && <span className="text-sm text-blue-500">Subiendo...</span>}
          </div>
          {form.imageUrl && (
            <div className="mt-2">
              <img
                src={form.imageUrl.startsWith('/images/') ? `${BACKEND_URL}${form.imageUrl}` : form.imageUrl}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-lg border"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-6 mb-6">
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={handleChange}
            className="w-4 h-4"
          />
          Activo (visible en la web)
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={handleChange}
            className="w-4 h-4"
          />
          Destacado
        </label>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex-1 py-3 rounded-xl font-bold text-white disabled:opacity-50"
          style={{ background: '#003DA5' }}
        >
          {saving ? 'Guardando...' : product ? 'Guardar cambios' : 'Crear producto'}
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-3 rounded-xl font-bold text-gray-600 border-2 border-gray-200"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
