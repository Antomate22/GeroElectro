import { useEffect, useState } from 'react';
import { getActiveProducts, searchProducts, getCategories, BACKEND_URL } from '../services/api';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import ModernCatalog from '../components/ModernCatalog';
import BenefitsSection from '../components/BenefitsSection';
import ReviewsSection from '../components/ReviewsSection';
import CtaWhatsapp from '../components/CtaWhatsapp';
import Footer from '../components/Footer';
import StickyWhatsapp from '../components/StickyWhatsapp';

export default function Landing() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getActiveProducts(),
      getCategories()
    ])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (query) => {
    if (!query.trim()) {
      getActiveProducts().then(setProducts).catch(console.error);
      return;
    }
    searchProducts(query).then(setProducts).catch(console.error);
  };

  const handleCategoryFilter = (categoryId) => {
    if (!categoryId) {
      getActiveProducts().then(setProducts).catch(console.error);
      return;
    }
    getActiveProducts().then(allProducts => {
      const filtered = allProducts.filter(p => p.categoryId === categoryId);
      setProducts(filtered);
    }).catch(console.error);
  };

  const handlePriceFilter = (priceRange) => {
    getActiveProducts().then(allProducts => {
      const filtered = allProducts.filter(p => {
        const price = p.price;
        return price >= priceRange.min && price <= priceRange.max;
      });
      setProducts(filtered);
    }).catch(console.error);
  };

  const handleSort = (sortBy) => {
    const sorted = [...products].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    setProducts(sorted);
  };

  return (
    <div className="min-h-screen bg-white font-barlow">
      <HeroSection />

      {/* Modern Catalog */}
      <section id="ofertas" className="bg-gradient-to-b from-gray-50 to-white">
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="text-center">
              <div className="animate-spin text-6xl mb-4">⚡</div>
              <p className="text-gray-600 text-lg font-semibold">Cargando catálogo...</p>
            </div>
          </div>
        ) : (
          <ModernCatalog
            products={products}
            categories={categories}
            onSearch={handleSearch}
            onCategoryFilter={handleCategoryFilter}
            onPriceFilter={handlePriceFilter}
            onSort={handleSort}
          />
        )}
      </section>

      <BenefitsSection />
      <ReviewsSection />
      <CtaWhatsapp />
      <Footer />
      <StickyWhatsapp />
    </div>
  );
}
