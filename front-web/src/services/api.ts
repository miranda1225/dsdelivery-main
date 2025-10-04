import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",   // 后端 Spring Boot 默认端口
});

// 定义下单请求的数据结构
export interface OrderPayload {
  address: string;
  latitude: number;
  longitude: number;
  products: { id: number }[];
}

// 获取所有商品
export const getProducts = () => api.get("/products");

// 创建新订单
export const createOrder = (data: OrderPayload) => api.post("/orders", data);

// 获取所有订单
export const getOrders = () => api.get("/orders");

export default api;
