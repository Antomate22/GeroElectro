import { useState } from 'react';
import { createTestimonial } from '../services/api';
import { Star, Upload, X } from 'lucide-react';

export default function TestimonialForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    text: '',
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.text.trim()) {
      setError('Por favor completa los campos requeridos');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Por favor ingresa un email válido');
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('email', formData.email);
      form.append('rating', formData.rating);
      form.append('text', formData.text);
      if (image) {
        form.append('image', image);
      }

      await createTestimonial(form);
      setSuccess('¡Testimonial enviado! Gracias por tu comentario. Será publicado después de la aprobación.');
      
      // Limpiar formulario
      setFormData({ name: '', email: '', rating: 5, text: '' });
      setImage(null);
      setPreview(null);

      // Callback para actualizar la lista
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2000);
      }
    } catch (err) {
      setError(err.message || 'Error al enviar el testimonial');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 max-w-2xl mx-auto animate-fade-in-up">
      <h3 className="text-2xl font-black mb-2" style={{ color: '#003DA5' }}>
        Cuéntanos tu experiencia
      </h3>
      <p className="text-gray-500 text-sm mb-6">Tu opinión nos ayuda a mejorar</p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Tu nombre"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="tu@email.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            required
          />
        </div>

        {/* Calificación */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ¿Cuántas estrellas nos das?
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setFormData({ ...formData, rating: num })}
                className="transition"
              >
                <Star
                  className="w-6 h-6"
                  fill={num <= formData.rating ? '#FFD600' : 'none'}
                  stroke={num <= formData.rating ? '#FFD600' : '#d1d5db'}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comentario */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tu comentario *
          </label>
          <textarea
            name="text"
            value={formData.text}
            onChange={handleInputChange}
            placeholder="Cuéntanos sobre tu experiencia con Gero Electro..."
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            required
          />
        </div>

        {/* Imagen */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Adjunta una foto (opcional)
          </label>
          {preview ? (
            <div className="relative w-32 h-32 rounded-lg overflow-hidden border-2 border-gray-300">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition">
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">Haz clic para adjuntar</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Botón */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg font-bold text-white text-sm transition disabled:opacity-50"
          style={{ background: loading ? '#ccc' : '#003DA5' }}
        >
          {loading ? 'Enviando...' : 'Enviar mi testimonial'}
        </button>
      </form>
    </div>
  );
}
