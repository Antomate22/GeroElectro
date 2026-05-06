import { useEffect, useState } from 'react';
import { getProducts, toggleProduct, deleteProduct, getAllTestimonials, approveTestimonial, deleteTestimonial, BACKEND_URL, getCategories, createCategory, updateCategory, deleteCategory } from '../services/api';
import ProductForm from '../components/ProductForm';
import CategoryForm from '../components/CategoryForm';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'geroelectro2025';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [inputPwd, setInputPwd] = useState('');
  const [error, setError] = useState('');
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'testimonials', or 'categories'

  const handleLogin = () => {
    if (inputPwd === ADMIN_PASSWORD) {
      setAuthed(true);
      setError('');
    } else {
      setError('Contraseña incorrecta');
    }
  };

  const fetchProducts = () => {
    setLoading(true);
    getProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const fetchTestimonials = () => {
    setLoading(true);
    getAllTestimonials()
      .then(setTestimonials)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const fetchCategories = () => {
    setLoading(true);
    getCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (authed) {
      fetchProducts();
      fetchTestimonials();
      fetchCategories();
    }
  }, [authed]);

  const handleToggle = async (id) => {
    await toggleProduct(id);
    fetchProducts();
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`¿Eliminar "${name}"? Esta acción no se puede deshacer.`)) return;
    await deleteProduct(id);
    fetchProducts();
  };

  const handleApproveTestimonial = async (id) => {
    await approveTestimonial(id);
    fetchTestimonials();
  };

  const handleDeleteTestimonial = async (id, name) => {
    if (!window.confirm(`¿Eliminar el testimonial de "${name}"? Esta acción no se puede deshacer.`)) return;
    await deleteTestimonial(id);
    fetchTestimonials();
  };

  const handleCategoryFormSuccess = () => {
    setShowCategoryForm(false);
    setEditCategory(null);
    fetchCategories();
  };

  const handleDeleteCategory = async (id, name) => {
    if (!window.confirm(`¿Eliminar la categoría "${name}"? Esta acción no se puede deshacer.`)) return;
    await deleteCategory(id);
    fetchCategories();
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditProduct(null);
    fetchProducts();
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <h1
              className="text-3xl font-black uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#003DA5' }}
            >
              GERO ELECTRO
            </h1>
            <p className="text-gray-500 mt-1">Panel de administración</p>
          </div>
          <input
            type="password"
            placeholder="Contraseña"
            value={inputPwd}
            onChange={(e) => setInputPwd(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:border-blue-500"
          />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-xl font-bold text-white text-lg"
            style={{ background: '#003DA5' }}
          >
            Ingresar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="text-white py-4 px-6" style={{ background: '#003DA5' }}>
        <div className="flex items-center justify-between mb-4">
          <h1
            className="text-2xl font-black uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ⚡ GERO ELECTRO — Admin
          </h1>
          {activeTab === 'products' && (
            <button
              onClick={() => { setShowForm(true); setEditProduct(null); }}
              className="px-4 py-2 rounded-xl font-bold text-sm"
              style={{ background: '#FFD600', color: '#003DA5' }}
            >
              + Agregar producto
            </button>
          )}
          {activeTab === 'categories' && (
            <button
              onClick={() => { setShowCategoryForm(true); setEditCategory(null); }}
              className="px-4 py-2 rounded-xl font-bold text-sm"
              style={{ background: '#FFD600', color: '#003DA5' }}
            >
              + Agregar categoría
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2 rounded-t-xl font-bold text-sm transition-colors ${
              activeTab === 'products'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-600'
            }`}
          >
            📦 Productos ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-2 rounded-t-xl font-bold text-sm transition-colors ${
              activeTab === 'categories'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-600'
            }`}
          >
            🏷️ Categorías ({categories.length})
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-6 py-2 rounded-t-xl font-bold text-sm transition-colors ${
              activeTab === 'testimonials'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-600'
            }`}
          >
            💬 Testimonios ({testimonials.length})
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4">
        {loading ? (
          <p className="text-center py-10 text-gray-500">Cargando...</p>
        ) : activeTab === 'products' ? (
          /* Tab de Productos */
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ background: '#f9fafb' }}>
                  <th className="px-4 py-3 font-semibold text-gray-600">Producto</th>
                  <th className="px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Categoría</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Precio</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Estado</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.imageUrl && (
                          <img src={p.imageUrl} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                        )}
                        <span className="font-medium text-gray-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">
                      {p.category?.name || '—'}
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: '#E3000F' }}>
                      ${Number(p.price).toLocaleString('es-AR')}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggle(p.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          p.active
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {p.active ? '✅ Activo' : '⭕ Inactivo'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setEditProduct(p); setShowForm(true); }}
                          className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: '#003DA5' }}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: '#E3000F' }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-400">
                      No hay productos. ¡Agregá el primero!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'categories' ? (
          /* Tab de Categorías */
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ background: '#f9fafb' }}>
                  <th className="px-4 py-3 font-semibold text-gray-600">Nombre</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Color</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Orden</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{cat.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-full border-2 border-gray-200"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="text-xs text-gray-500">{cat.color}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{cat.order}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setEditCategory(cat); setShowCategoryForm(true); }}
                          className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: '#003DA5' }}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(cat.id, cat.name)}
                          className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: '#E3000F' }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-gray-400">
                      No hay categorías aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          /* Tab de Testimonios */
          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ background: '#f9fafb' }}>
                  <th className="px-4 py-3 font-semibold text-gray-600">Cliente</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Calificación</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Comentario</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Estado</th>
                  <th className="px-4 py-3 font-semibold text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {testimonials.map((t) => (
                  <tr key={t.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {t.imageUrl && (
                          <img src={`${BACKEND_URL}${t.imageUrl}`} alt={t.name} className="w-10 h-10 object-cover rounded-full" />
                        )}
                        <div>
                          <div className="font-medium text-gray-800">{t.name}</div>
                          <div className="text-xs text-gray-500">{t.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < t.rating ? 'text-yellow-400' : 'text-gray-300'}>
                            ★
                          </span>
                        ))}
                        <span className="ml-2 text-sm text-gray-600">({t.rating})</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 max-w-xs">
                      <p className="text-gray-700 text-sm line-clamp-2">{t.text}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        t.approved
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {t.approved ? '✅ Aprobado' : '⏳ Pendiente'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {!t.approved && (
                          <button
                            onClick={() => handleApproveTestimonial(t.id)}
                            className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                            style={{ background: '#28a745' }}
                          >
                            ✅ Aprobar
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteTestimonial(t.id, t.name)}
                          className="px-3 py-1 rounded-lg text-xs font-bold text-white"
                          style={{ background: '#E3000F' }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {testimonials.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-400">
                      No hay testimonios aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal formulario */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold" style={{ color: '#003DA5' }}>
                {editProduct ? 'Editar producto' : 'Nuevo producto'}
              </h2>
              <button
                onClick={() => { setShowForm(false); setEditProduct(null); }}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <ProductForm
                product={editProduct}
                onSuccess={handleFormSuccess}
                onCancel={() => { setShowForm(false); setEditProduct(null); }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Modal formulario categoría */}
      {showCategoryForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold" style={{ color: '#003DA5' }}>
                {editCategory ? 'Editar categoría' : 'Nueva categoría'}
              </h2>
              <button
                onClick={() => { setShowCategoryForm(false); setEditCategory(null); }}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <CategoryForm
                category={editCategory}
                onSuccess={async (data) => {
                  if (editCategory) {
                    await updateCategory(editCategory.id, data);
                  } else {
                    await createCategory(data);
                  }
                  handleCategoryFormSuccess();
                }}
                onCancel={() => { setShowCategoryForm(false); setEditCategory(null); }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
