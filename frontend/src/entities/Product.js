import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

function normalize(product) {
  if (!product) return product;
  return { ...product, id: product.id || product._id };
}

export const Product = {
  async list({ search = '', category = 'all', sortBy = 'name', order = 'asc' } = {}) {
    const { data } = await api.get('/products', { params: { search, category, sortBy, order } });
    return Array.isArray(data) ? data.map(normalize) : data;
  },

  async get(id) {
    const { data } = await api.get(`/products/${id}`);
    return normalize(data);
  },

  async create(payload) {
    const config = {
      headers: {
        'Content-Type': payload instanceof FormData ? 'multipart/form-data' : 'application/json',
      },
    };
    const { data } = await api.post('/products', payload, config);
    return normalize(data);
  },

  async update(id, payload) {
    const config = {
      headers: {
        'Content-Type': payload instanceof FormData ? 'multipart/form-data' : 'application/json',
      },
    };
    const { data } = await api.put(`/products/${id}`, payload, config);
    return normalize(data);
  },

  async deleteImage(productId, publicId) {
    const { data } = await api.delete(`/products/${productId}/images/${publicId}`);
    return normalize(data);
  },

  async delete(id) {
    const { data } = await api.delete(`/products/${id}`);
    return normalize(data);
  },
};


