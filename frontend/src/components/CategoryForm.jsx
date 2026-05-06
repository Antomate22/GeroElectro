import { useState } from 'react';

export default function CategoryForm({ category, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    name: category?.name || '',
    color: category?.color || '#3B82F6',
    order: category?.order || 1,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async () => {
    if (!form.name) {
      setError('El nombre es obligatorio');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSuccess(form);
    } catch (e) {
      setError('Error al guardar la categoría');
    } finally {
      setSaving(false);
    }
  };

  const colorOptions = [
    '#3B82F6', // blue
    '#10B981', // green
    '#8B5CF6', // purple
    '#F59E0B', // amber
    '#EF4444', // red
    '#EC4899', // pink
    '#06B6D4', // cyan
    '#84CC16', // lime
    '#6366F1', // indigo
    '#14B8A6', // teal
  ];

  return (
    <div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre de la categoría *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Ej: Frío, Lavado, Cocina"
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Color</label>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, color }))}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                form.color === color ? 'border-gray-900 scale-110' : 'border-gray-300 hover:scale-105'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <input
          type="color"
          name="color"
          value={form.color}
          onChange={handleChange}
          className="w-full h-10 mt-2 border-2 border-gray-200 rounded-lg cursor-pointer"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Orden</label>
        <input
          type="number"
          name="order"
          value={form.order}
          onChange={handleChange}
          min="1"
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">Menor número = aparece primero</p>
      </div>

      {/* Preview */}
      <div className="mb-6 p-4 bg-gray-50 rounded-xl">
        <p className="text-sm font-semibold text-gray-700 mb-2">Vista previa:</p>
        <div
          className="inline-block px-4 py-2 rounded-lg text-white font-medium"
          style={{ backgroundColor: form.color }}
        >
          {form.name || 'Nombre de la categoría'}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex-1 py-3 rounded-xl font-bold text-white disabled:opacity-50"
          style={{ background: '#003DA5' }}
        >
          {saving ? 'Guardando...' : category ? 'Guardar cambios' : 'Crear categoría'}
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
