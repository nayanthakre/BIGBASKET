import axios from "axios";

const API = "/api/BigBasket";

// GET all products
export const getAllProducts = () =>
  axios.get(`${API}/GetAllProducts`);

// GET all products by category ID
export const getALLProduct = (id) =>
  axios.get(`${API}/GetAllProductsByCategoryId?id=${id}`);

// GET single product by ID
export const getProductById = (id) =>
  axios.get(`${API}/GetProductById?id=${id}`);

// POST create new product
export const createProduct = (data) =>
  axios.post(`${API}/CreateProduct`, data);

// POST update product
export const updateProduct = (data) =>
  axios.post(`${API}/UpdateProduct`, data);

// DELETE product by ID
export const deleteProduct = (id) =>
  axios.delete(`${API}/DeleteProductById?id=${id}`);