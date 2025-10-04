import React, { useEffect, useState } from 'react';
import { getProducts, createOrder } from '../services/api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [address, setAddress] = useState('123 Demo Street');
  const [latitude, setLatitude] = useState('-23.561680');
  const [longitude, setLongitude] = useState('-46.656139');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProducts().then(res => setProducts(res.data));
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        products: selectedIds.map(id => ({ id }))
      };
      await createOrder(payload);
      alert('下单成功！');
      setSelectedIds([]);
    } catch (err) {
      console.error(err);
      alert('下单失败，请检查后端是否运行以及端口是否匹配');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth: 900, margin: '20px auto', padding: 16}}>
      <h2>商品列表</h2>
      <form onSubmit={handleSubmit} style={{marginBottom: 16}}>
        <div style={{display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8}}>
          <input value={address} onChange={e => setAddress(e.target.value)} placeholder="收货地址" style={{flex: 1, minWidth: 200}} />
          <input value={latitude} onChange={e => setLatitude(e.target.value)} placeholder="纬度 latitude" style={{width: 160}} />
          <input value={longitude} onChange={e => setLongitude(e.target.value)} placeholder="经度 longitude" style={{width: 160}} />
          <button type="submit" disabled={loading}>{loading ? '提交中...' : '提交订单'}</button>
        </div>
      </form>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16}}>
        {products.map(p => (
          <div key={p.id} onClick={() => toggleSelect(p.id)} style={{
            border: selectedIds.includes(p.id) ? '2px solid green' : '1px solid #ccc',
            padding: 12, cursor: 'pointer'
          }}>
            <img src={p.imageUri} alt={p.name} style={{maxWidth: '100%'}} />
            <h4>{p.name}</h4>
            <div>{p.price} 美元</div>
          </div>
        ))}
      </div>
    </div>
  );
}
