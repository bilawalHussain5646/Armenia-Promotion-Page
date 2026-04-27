const API_BASE_URL = 'https://armenia-backend.lggf-promotor.com/api';

// Public API
export const fetchBanners = async () => {
  const response = await fetch(`${API_BASE_URL}/banners`);
  return response.json();
};

export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  return response.json();
};

export const fetchProducts = async (categoryId) => {
  const response = await fetch(`${API_BASE_URL}/products/${categoryId}`);
  return response.json();
};

export const login = async (username, password) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) throw new Error('Invalid credentials');
  return response.json();
};

// Admin API
export const fetchAllAdminData = async () => {
  const response = await fetch(`${API_BASE_URL}/admin/all`);
  return response.json();
};

export const updateBanners = async (banners) => {
  const response = await fetch(`${API_BASE_URL}/admin/banners`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(banners),
  });
  return response.json();
};

export const saveCategory = async (category) => {
  const response = await fetch(`${API_BASE_URL}/admin/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category),
  });
  return response.json();
};

export const deleteCategory = async (categoryId) => {
  const response = await fetch(`${API_BASE_URL}/admin/categories/${categoryId}`, {
    method: 'DELETE',
  });
  return response.json();
};

export const saveProduct = async (product) => {
  const response = await fetch(`${API_BASE_URL}/admin/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  return response.json();
};

export const deleteProduct = async (productId) => {
  const response = await fetch(`${API_BASE_URL}/admin/products/${productId}`, {
    method: 'DELETE',
  });
  return response.json();
};
