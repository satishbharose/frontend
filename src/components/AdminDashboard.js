import React, {useEffect, useState} from 'react';
import api from '../api';

export default function AdminDashboard(){
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [userId, setUserId] = useState('');
  const [value, setValue] = useState('');

  useEffect(()=>{ api.get('/food-items').then(r=>setItems(r.data)); }, []);

  const addItem = async () => {
    await api.post('/food-items', { name, price: parseFloat(price) });
    const r = await api.get('/food-items'); setItems(r.data);
    setName(''); setPrice('');
  }

  const generateCoupon = async () => {
    if (!userId || !value) { alert('enter userId and value'); return; }
    await api.post('/coupons/generate', null, { params: { userId, value } });
    alert('Coupon generated');
    setUserId(''); setValue('');
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card">
        <h3>Add Food Item</h3>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
        <button onClick={addItem}>Add</button>
      </div>

      <div className="card">
        <h3>Generate Coupon for User (enter userId)</h3>
        <input placeholder="userId" value={userId} onChange={e=>setUserId(e.target.value)} />
        <input placeholder="value" value={value} onChange={e=>setValue(e.target.value)} />
        <button onClick={generateCoupon}>Generate</button>
      </div>

      <div className="card">
        <h3>Food Items</h3>
        <ul>{items.map(it=> <li key={it.id}>{it.name} - ₹{it.price}</li>)}</ul>
      </div>
    </div>
  );
}
