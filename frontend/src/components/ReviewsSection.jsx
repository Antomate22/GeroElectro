import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { getTestimonials } from '../services/api';
import TestimonialForm from './TestimonialForm';

const API_BASE_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:3002';

export default function ReviewsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const data = await getTestimonials();
      setTestimonials(data);
    } catch (error) {
      console.error('Error cargando testimonios:', error);
    } finally {
      setLoading(false);
    }
  };


}
