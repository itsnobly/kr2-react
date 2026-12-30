import { api } from './client';

// получение  продуктов
export const getAllProducts = async (offset = 0, limit = 12) =>
  (
    await api.get('/products', {
      params: { offset, limit },
    })
  ).data;

// фильтрация продуктов
export const getFilteredProducts = async (filters) =>
  (
    await api.get('/products', {
      params: filters,
    })
  ).data;

// получение 1 товара
export const getProduct = async (id) => (await api.get(`/products/${id}`)).data;

// создание продукта
export const createProduct = async (newProduct) =>
  (await api.post('/products', newProduct)).data;

// изменеие продлукта
export const updateProduct = async (id, product) =>
  (await api.put(`/products/${id}`, product)).data;

// yдаление
export const deleteProduct = async (id) =>
  (await api.delete(`/products/${id}`)).data;
// получение категорий
export const getCategories = async () => (await api.get('/categories')).data;
export const getOneCategories = async (id) =>
  (await api.get(`/categories/${id}`)).data;
