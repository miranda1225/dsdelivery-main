import axios from 'axios';

// 如果你的后端在 8081，请把端口改成 8081
const API_URL = 'http://localhost:8080';

export const getProducts = () => axios.get(`${API_URL}/products`);
export const getOrders   = () => axios.get(`${API_URL}/orders`);
export const createOrder = (payload) => axios.post(`${API_URL}/orders`, 
payload);
export const deliverOrder = (id) => 
axios.put(`${API_URL}/orders/${id}/delivered`);

