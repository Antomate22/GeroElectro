require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const productRoutes = require('./routes/products');
const testimonialRoutes = require('./routes/testimonials');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/images', express.static(path.join(__dirname, '../images')));

// Rutas
app.use('/api', productRoutes);
app.use('/api', testimonialRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true, mensaje: 'GERO ELECTRO API funcionando ✅' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
