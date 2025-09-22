import React, {useEffect, useState} from 'react';
import api from '../api';

export default function UserDashboard(){
  const userId = localStorage.getItem('userId');
  const [coupons, setCoupons] = useState([]);
  const [items, setItems] = useState([]);
  const [code, setCode] = useState('');
  const [itemId, setItemId] = useState('');

  useEffect(()=>{
    if(userId){
      api.get(`/users/${userId}/coupons`).then(r=>setCoupons(r.data));
    }
    api.get('/food-items').then(r=>setItems(r.data));
  },[userId]);

  const redeem = async ()=>{
    try{
      const r = await api.post('/coupons/redeem', null, { params: { code, userId, itemId } });
      alert('Redeemed! Transaction id: ' + r.data.id);
      const rc = await api.get(`/users/${userId}/coupons`); setCoupons(rc.data);
    } catch(e){ alert('Error: '+ (e.response?.data?.error || e.message)); }
  }

  return (
    <div>
      <h2>User Dashboard</h2>
      <div className="card">
        <h3>Coupons</h3>
        <ul>{coupons.map(c=> <li key={c.id}>{c.code} - ₹{c.value} - {c.used? 'Used':'Available'}</li>)}</ul>
      </div>

      <div className="card">
        <h3>Redeem Coupon</h3>
        <input placeholder="Coupon code" value={code} onChange={e=>setCode(e.target.value)} />
        <select value={itemId} onChange={e=>setItemId(e.target.value)}>
          <option value="">--select item--</option>
          {items.map(it=> <option key={it.id} value={it.id}>{it.name} - ₹{it.price}</option>)}
        </select>
        <button onClick={redeem}>Redeem</button>
      </div>
    </div>
  );
}
