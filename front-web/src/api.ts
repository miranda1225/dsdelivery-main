import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

export function fetchProducts() {
  return axios(`${API_URL}/products`);
}

export function saveOrder(order: any) {
  return axios.post(`${API_URL}/orders`, order);
}

export function fetchLocalMapBox(local: string) {
  return axios.get(
    
`https://api.mapbox.com/geocoding/v5/mapbox.places/${local}.json?access_token=${process.env.REACT_APP_ACESS_TOKEN_MAP_BOX}`
  );
}

// ✅ 新增的：获取订单列表
export function fetchOrders() {
  return axios(`${API_URL}/orders`);
}

