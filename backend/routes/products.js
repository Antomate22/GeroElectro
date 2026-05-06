const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, toggleProduct, deleteProduct, getCategories, createCategory, updateCategory, deleteCategory } = require('../data/dataAccess');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

// Configurar multer para subir imágenes de productos
const productStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../images/products');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `product_${Date.now()}_${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`);
  },
});

const productUpload = multer({
  storage: productStorage,
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten imágenes (JPEG, PNG, WebP)'));
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB máximo
});

// GET /api/products — todos los productos con categoría
router.get('/products', async (req, res) => {
  try {
    const products = getProducts({ includeCategory: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
});

// GET /api/products/search — buscar productos por nombre o descripción
router.get('/products/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Parámetro de búsqueda requerido' });
    }

    const products = getProducts({ 
      search: q, 
      activeOnly: true, 
      includeCategory: true 
    });
    res.json(products);
  } catch (error) {
    console.error('Error en búsqueda de productos:', error);
    res.status(500).json({ error: 'Error al buscar productos' });
  }
});

// GET /api/products/active — solo productos activos
router.get('/products/active', async (req, res) => {
  try {
    const products = getProducts({ activeOnly: true, includeCategory: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos activos' });
  }
});

// GET /api/categories — todas las categorías
router.get('/categories', async (req, res) => {
  try {
    const categories = getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las categorías' });
  }
});

// POST /api/categories — crear categoría
router.post('/categories', async (req, res) => {
  try {
    const { name, color, order } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'El nombre es obligatorio' });
    }

    const category = createCategory(name, color, order);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la categoría' });
  }
});

// PUT /api/categories/:id — actualizar categoría
router.put('/categories/:id', async (req, res) => {
  try {
    const { name, color, order } = req.body;

    const category = updateCategory(req.params.id, name, color, order);

    if (!category) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json(category);
  } catch (error) {
    console.error('Error al actualizar categoría:', error);
    res.status(500).json({ error: 'Error al actualizar la categoría' });
  }
});

// DELETE /api/categories/:id — eliminar categoría
router.delete('/categories/:id', async (req, res) => {
  try {
    const deleted = deleteCategory(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json({ mensaje: 'Categoría eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la categoría' });
  }
});

// POST /api/products — crear producto
router.post('/products', async (req, res) => {
  try {
    const { name, description, imageUrl, price, oldPrice, categoryId, catalog, active, featured } = req.body;

    if (!name || !price) {
      return res.status(400).json({ error: 'El nombre y el precio son obligatorios' });
    }

    const product = createProduct({
      name,
      description,
      imageUrl,
      price,
      oldPrice,
      categoryId,
      catalog,
      active,
      featured,
      includeCategory: true
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
});

// PUT /api/products/:id — actualizar producto completo
router.put('/products/:id', async (req, res) => {
  try {
    const { name, description, imageUrl, price, oldPrice, categoryId, catalog, active, featured } = req.body;

    const product = updateProduct(req.params.id, {
      name,
      description,
      imageUrl,
      price,
      oldPrice,
      categoryId,
      catalog,
      active,
      featured,
      includeCategory: true
    });

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
});

// PATCH /api/products/:id/toggle — activar/desactivar
router.patch('/products/:id/toggle', async (req, res) => {
  try {
    const product = toggleProduct(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al cambiar el estado del producto' });
  }
});

// DELETE /api/products/:id — eliminar producto
router.delete('/products/:id', async (req, res) => {
  try {
    const { getProductById } = require('../data/dataAccess');
    const product = getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    // Eliminar imagen si existe y es local
    if (product.imageUrl && product.imageUrl.startsWith('/images/')) {
      const imagePath = path.join(__dirname, '../..', product.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    const deleted = deleteProduct(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
});

// POST /api/products/upload — subir imagen de producto
router.post('/products/upload', productUpload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se ha subido ninguna imagen' });
    }

    const imageUrl = `/images/products/${req.file.filename}`;
    res.json({ imageUrl });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    res.status(500).json({ error: 'Error al subir imagen' });
  }
});

module.exports = router;
