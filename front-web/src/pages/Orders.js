import React, { useEffect, useState } from 'react';
import { getOrders } from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders().then(res => setOrders(res.data));
  }, []);

  return (
    <div style={{maxWidth: 900, margin: '20px auto', padding: 16}}>
      <h2>订单列表</h2>
      <table border="1" cellPadding="8" style={{width: '100%'}}>
        <thead>
          <tr>
            <th>ID</th>
            <th>地址</th>
            <th>状态</th>
            <th>下单时间</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.address}</td>
              <td>{o.status === 0 ? '待处理' : '已完成'}</td>
              <td>{new Date(o.moment).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
