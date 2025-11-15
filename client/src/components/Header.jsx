import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header>
      <h1 style={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '80px',
        padding: '0 40px',
        color: 'white',
        fontSize: '32px',
        fontWeight: 700,
        letterSpacing: '3px',
        margin: 0,
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
        width: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw'
      }}>
        <span>MEDREMINDER</span>
        
        {!isAuthPage && token && (
          <nav style={{
            display: 'flex',
            gap: '35px',
            alignItems: 'center'
          }}>
            <Link to="/dashboard" style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = '2px 2px 8px rgba(255,255,255,0.8)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = '1px 1px 2px rgba(0,0,0,0.3)';
              e.target.style.transform = 'scale(1)';
            }}>
              Dashboard
            </Link>
            <Link to="/reminders" style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = '2px 2px 8px rgba(255,255,255,0.8)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = '1px 1px 2px rgba(0,0,0,0.3)';
              e.target.style.transform = 'scale(1)';
            }}>
              Reminders
            </Link>
            <Link to="/profile" style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = '2px 2px 8px rgba(255,255,255,0.8)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = '1px 1px 2px rgba(0,0,0,0.3)';
              e.target.style.transform = 'scale(1)';
            }}>
              Profile
            </Link>
            <Link to="/history" style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = '2px 2px 8px rgba(255,255,255,0.8)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = '1px 1px 2px rgba(0,0,0,0.3)';
              e.target.style.transform = 'scale(1)';
            }}>
              History
            </Link>
            <Link to="/login" onClick={handleLogout} style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.target.style.textShadow = '2px 2px 8px rgba(255,255,255,0.8)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = '1px 1px 2px rgba(0,0,0,0.3)';
              e.target.style.transform = 'scale(1)';
            }}>
              Logout
            </Link>
          </nav>
        )}
      </h1>
    </header>
  );
}