const express = require('express');
const router = express.Router();
const { getTestimonials, createTestimonial, approveTestimonial, deleteTestimonial } = require('../data/dataAccess');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

// Configurar multer para subir imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../images/testimonials');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `testimonial_${Date.now()}_${Math.random().toString(36).substring(7)}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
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

// GET /api/testimonials — obtener testimonios aprobados
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = getTestimonials({ approvedOnly: true });
    res.json(testimonials);
  } catch (error) {
    console.error('Error al obtener testimonios:', error);
    res.status(500).json({ error: 'Error al obtener testimonios' });
  }
});

// GET /api/testimonials/admin — obtener todos los testimonios (para admin)
router.get('/testimonials/admin', async (req, res) => {
  try {
    const testimonials = getTestimonials();
    res.json(testimonials);
  } catch (error) {
    console.error('Error al obtener testimonios:', error);
    res.status(500).json({ error: 'Error al obtener testimonios' });
  }
});

// PUT /api/testimonials/:id/approve — aprobar testimonial
router.put('/testimonials/:id/approve', async (req, res) => {
  try {
    const testimonial = approveTestimonial(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial no encontrado' });
    }
    res.json(testimonial);
  } catch (error) {
    console.error('Error al aprobar testimonial:', error);
    res.status(500).json({ error: 'Error al aprobar testimonial' });
  }
});

// DELETE /api/testimonials/:id — eliminar testimonial
router.delete('/testimonials/:id', async (req, res) => {
  try {
    const { getTestimonialById } = require('../data/dataAccess');
    const testimonial = getTestimonialById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial no encontrado' });
    }

    // Eliminar imagen si existe
    if (testimonial.imageUrl) {
      const imagePath = path.join(__dirname, '../..', testimonial.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    const deleted = deleteTestimonial(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Testimonial no encontrado' });
    }

    res.json({ message: 'Testimonial eliminado' });
  } catch (error) {
    console.error('Error al eliminar testimonial:', error);
    res.status(500).json({ error: 'Error al eliminar testimonial' });
  }
});

// POST /api/testimonials — crear nuevo testimonial
router.post('/testimonials', upload.single('image'), async (req, res) => {
  try {
    const { name, email, rating, text } = req.body;

    if (!name || !email || !text) {
      return res.status(400).json({ error: 'Nombre, email y texto son obligatorios' });
    }

    let imageUrl = null;
    if (req.file) {
      imageUrl = `/images/testimonials/${req.file.filename}`;
    }

    const testimonial = createTestimonial({
      name,
      email,
      rating: parseInt(rating) || 5,
      text,
      imageUrl,
      approved: false
    });

    res.status(201).json({
      ...testimonial,
      message: 'Testimonial enviado. ¡Gracias por tu comentario!',
    });
  } catch (error) {
    console.error('Error al crear testimonial:', error);
    res.status(500).json({ error: 'Error al crear testimonial' });
  }
});

module.exports = router;
