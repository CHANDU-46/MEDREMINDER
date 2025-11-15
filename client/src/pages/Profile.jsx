import React, { useEffect, useState } from 'react';
import api from '../api/api';
import Header from '../components/Header';

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
        alert('Could not fetch profile');
      }
    }
    load();
  }, []);

  if (!user) return (
    <>
      <Header />
      <div className="page-container">
        <p>Loading profile...</p>
      </div>
    </>
  );

  return (
    <>
      <Header />
      <div className="page-container">
        <h2>Account Information</h2>
        <div style={{ textAlign: 'left', marginTop: 24 }}>
          <p style={{ marginBottom: 16 }}>
            <strong style={{ color: '#4a5568' }}>Name:</strong>
            <span style={{ marginLeft: 12, color: '#2d3748', fontSize: '18px' }}>{user.name}</span>
          </p>
          <p>
            <strong style={{ color: '#4a5568' }}>Email:</strong>
            <span style={{ marginLeft: 12, color: '#2d3748', fontSize: '18px' }}>{user.email}</span>
          </p>
        </div>
      </div>
    </>
  );
}