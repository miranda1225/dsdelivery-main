import './styles.css';
import { useEffect, useState } from 'react';
import { fetchOrders } from '../api';

type Product = {
  id: number;
  name: string;
  imageUri: string;
};

type Order = {
  id: number;
  address: string;
  status: string;
  products: Product[];
};

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchOrders().then(response => setOrders(response.data));
  }, []);

  return (
    <div className="orders-container">
      <h2>Orders</h2>
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <h3>Order #{order.id}</h3>
          <p><b>Address:</b> {order.address}</p>
          <p><b>Status:</b> {order.status}</p>
          <p><b>Products:</b></p>
          <ul>
            {order.products.map(p => (
              <li key={p.id} style={{ marginBottom: "10px" }}>
                {p.name}
                <img
                  src={p.imageUri}
                  alt={p.name}
                  style={{ width: "80px", marginLeft: "10px", borderRadius: "8px" }}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Orders;
