import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('role', r.data.role);
      localStorage.setItem('username', r.data.username);
      localStorage.setItem('userId', r.data.userId);
      alert('Login successful as ' + r.data.role);
      if (r.data.role === 'ADMIN') nav('/admin'); else nav('/user');
    } catch (e) {
      alert('Login failed: ' + (e.response?.data?.error || e.message));
    }
  };

  return (
    <div className="card">
      <h2>Food Coupon System — Login</h2>
      <form onSubmit={submit}>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <p>Use <b>admin/password</b> or <b>satish/password</b> (created by backend initializer).</p>
    </div>
  );
}
