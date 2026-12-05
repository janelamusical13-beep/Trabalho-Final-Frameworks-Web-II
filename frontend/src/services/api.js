import axios from 'axios';

const api = axios.create({
  baseURL: '',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthService = {
  login: (dados) => api.post('/auth/login', dados),
  register: (dados) => api.post('/auth/register', dados),
};

export const LivroService = {
  listar: () => api.get('/api/livros'),
  buscarPorId: (id) => api.get(`/api/livros/${id}`),
  criar: (dados) => api.post('/api/livros', dados),
  atualizar: (id, dados) => api.put(`/api/livros/${id}`, dados),
  deletar: (id) => api.delete(`/api/livros/${id}`),
};

export const CategoriaService = {
  listar: () => api.get('/api/categorias'),
  criar: (dados) => api.post('/api/categorias', dados),
};

export default api;
