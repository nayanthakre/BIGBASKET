import axios from "axios";

const API = "/api/BigBasket";

// POST login
export const loginUser = (data) =>
  axios.post(`${API}/Login`, data);

// POST register
export const registerUser = (data) =>
  axios.post(`${API}/RegisterCustomer`, data);
