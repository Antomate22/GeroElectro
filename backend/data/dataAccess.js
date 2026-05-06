const fs = require('fs');
const path = require('path');

const DATA_FILE_PATH = path.join(__dirname, 'data.json');

// Read data from JSON file
function readData() {
  try {
    const data = fs.readFileSync(DATA_FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return { categories: [], products: [], testimonials: [] };
  }
}

// Write data to JSON file
function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing data file:', error);
    return false;
  }
}

// Helper to get next ID
function getNextId(items) {
  if (items.length === 0) return 1;
  return Math.max(...items.map(item => item.id)) + 1;
}

// Helper to get current timestamp
function getTimestamp() {
  return new Date().toISOString();
}

// Helper to join category with product
function joinCategory(product, categories) {
  const category = categories.find(c => c.id === product.categoryId);
  return { ...product, category };
}

// ==================== CATEGORIES ====================

function getCategories() {
  const data = readData();
  return data.categories.sort((a, b) => a.order - b.order);
}

function getCategoryById(id) {
  const data = readData();
  return data.categories.find(c => c.id === parseInt(id));
}

function createCategory(name, color, order) {
  const data = readData();
  const newCategory = {
    id: getNextId(data.categories),
    name,
    color: color || '#3B82F6',
    order: order || getNextId(data.categories),
    createdAt: getTimestamp()
  };
  data.categories.push(newCategory);
  writeData(data);
  return newCategory;
}

function updateCategory(id, name, color, order) {
  const data = readData();
  const category = data.categories.find(c => c.id === parseInt(id));
  if (!category) return null;
  if (name !== undefined) category.name = name;
  if (color !== undefined) category.color = color;
  if (order !== undefined) category.order = order;
  writeData(data);
  return category;
}

function deleteCategory(id) {
  const data = readData();
  const index = data.categories.findIndex(c => c.id === parseInt(id));
  if (index === -1) return false;
  data.categories.splice(index, 1);
  writeData(data);
  return true;
}

// ==================== PRODUCTS ====================

function getProducts(options = {}) {
  const data = readData();
  let products = [...data.products];

  // Filter by active status
  if (options.activeOnly) {
    products = products.filter(p => p.active);
  }

  // Filter by featured
  if (options.featuredOnly) {
    products = products.filter(p => p.featured);
  }

  // Filter by category
  if (options.categoryId) {
    products = products.filter(p => p.categoryId === parseInt(options.categoryId));
  }

  // Search by name or description
  if (options.search) {
    const searchLower = options.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(searchLower) ||
      (p.description && p.description.toLowerCase().includes(searchLower))
    );
  }

  // Sort by createdAt desc
  products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Join with categories if requested
  if (options.includeCategory) {
    products = products.map(p => joinCategory(p, data.categories));
  }

  return products;
}

function getProductById(id, includeCategory = false) {
  const data = readData();
  const product = data.products.find(p => p.id === parseInt(id));
  if (!product) return null;
  if (includeCategory) {
    return joinCategory(product, data.categories);
  }
  return product;
}

function createProduct(productData) {
  const data = readData();
  const newProduct = {
    id: getNextId(data.products),
    categoryId: productData.categoryId ? parseInt(productData.categoryId) : null,
    name: productData.name,
    description: productData.description || null,
    imageUrl: productData.imageUrl || null,
    price: parseFloat(productData.price),
    oldPrice: productData.oldPrice ? parseFloat(productData.oldPrice) : null,
    catalog: productData.catalog || null,
    active: productData.active ?? false,
    featured: productData.featured ?? false,
    createdAt: getTimestamp(),
    updatedAt: getTimestamp()
  };
  data.products.push(newProduct);
  writeData(data);
  if (productData.includeCategory) {
    return joinCategory(newProduct, data.categories);
  }
  return newProduct;
}

function updateProduct(id, productData) {
  const data = readData();
  const product = data.products.find(p => p.id === parseInt(id));
  if (!product) return null;

  if (productData.name !== undefined) product.name = productData.name;
  if (productData.description !== undefined) product.description = productData.description || null;
  if (productData.imageUrl !== undefined) product.imageUrl = productData.imageUrl || null;
  if (productData.price !== undefined) product.price = parseFloat(productData.price);
  if (productData.oldPrice !== undefined) product.oldPrice = productData.oldPrice ? parseFloat(productData.oldPrice) : null;
  if (productData.categoryId !== undefined) product.categoryId = productData.categoryId ? parseInt(productData.categoryId) : null;
  if (productData.catalog !== undefined) product.catalog = productData.catalog || null;
  if (productData.active !== undefined) product.active = productData.active;
  if (productData.featured !== undefined) product.featured = productData.featured;
  product.updatedAt = getTimestamp();

  writeData(data);
  if (productData.includeCategory) {
    return joinCategory(product, data.categories);
  }
  return product;
}

function toggleProduct(id) {
  const data = readData();
  const product = data.products.find(p => p.id === parseInt(id));
  if (!product) return null;
  product.active = !product.active;
  product.updatedAt = getTimestamp();
  writeData(data);
  return joinCategory(product, data.categories);
}

function deleteProduct(id) {
  const data = readData();
  const index = data.products.findIndex(p => p.id === parseInt(id));
  if (index === -1) return false;
  data.products.splice(index, 1);
  writeData(data);
  return true;
}

// ==================== TESTIMONIALS ====================

function getTestimonials(options = {}) {
  const data = readData();
  let testimonials = [...data.testimonials];

  // Filter by approved
  if (options.approvedOnly) {
    testimonials = testimonials.filter(t => t.approved);
  }

  // Sort by createdAt desc
  testimonials.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return testimonials;
}

function getTestimonialById(id) {
  const data = readData();
  return data.testimonials.find(t => t.id === parseInt(id));
}

function createTestimonial(testimonialData) {
  const data = readData();
  const newTestimonial = {
    id: getNextId(data.testimonials),
    name: testimonialData.name,
    email: testimonialData.email,
    rating: testimonialData.rating || 5,
    text: testimonialData.text,
    imageUrl: testimonialData.imageUrl || null,
    approved: testimonialData.approved ?? false,
    createdAt: getTimestamp()
  };
  data.testimonials.push(newTestimonial);
  writeData(data);
  return newTestimonial;
}

function updateTestimonial(id, testimonialData) {
  const data = readData();
  const testimonial = data.testimonials.find(t => t.id === parseInt(id));
  if (!testimonial) return null;

  if (testimonialData.name !== undefined) testimonial.name = testimonialData.name;
  if (testimonialData.email !== undefined) testimonial.email = testimonialData.email;
  if (testimonialData.rating !== undefined) testimonial.rating = testimonialData.rating;
  if (testimonialData.text !== undefined) testimonial.text = testimonialData.text;
  if (testimonialData.imageUrl !== undefined) testimonial.imageUrl = testimonialData.imageUrl || null;
  if (testimonialData.approved !== undefined) testimonial.approved = testimonialData.approved;

  writeData(data);
  return testimonial;
}

function approveTestimonial(id) {
  const data = readData();
  const testimonial = data.testimonials.find(t => t.id === parseInt(id));
  if (!testimonial) return null;
  testimonial.approved = true;
  writeData(data);
  return testimonial;
}

function deleteTestimonial(id) {
  const data = readData();
  const index = data.testimonials.findIndex(t => t.id === parseInt(id));
  if (index === -1) return false;
  data.testimonials.splice(index, 1);
  writeData(data);
  return true;
}

module.exports = {
  // Categories
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  // Products
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  toggleProduct,
  deleteProduct,
  // Testimonials
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  approveTestimonial,
  deleteTestimonial
};
