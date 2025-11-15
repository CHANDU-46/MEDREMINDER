import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className="page-container">
        <h2>Welcome Back!</h2>
        <nav>
          <Link to="/reminders">📋 My Reminders</Link>
          <Link to="/profile">👤 Profile</Link>
        </nav>
        <p style={{ marginTop: 24, color: '#4a5568' }}>
           Manage your medication reminders and stay on track with your health.
        </p>
      </div>
    </>
  );
}