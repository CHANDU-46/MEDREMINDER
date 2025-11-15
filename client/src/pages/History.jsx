import React, { useEffect, useState } from 'react';
import api from '../api/api';
import Header from '../components/Header';

export default function History() {
  const [userData, setUserData] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const token = localStorage.getItem('token');
        
        // Fetch user profile
        const userRes = await api.get('/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(userRes.data);

        // Fetch all reminders
        const remindersRes = await api.get('/reminders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReminders(remindersRes.data || []);
      } catch (err) {
        console.error('Error fetching history:', err);
        alert('Could not load history');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <div className="page-container">
          <p>Loading history...</p>
        </div>
      </>
    );
  }

  const activeReminders = reminders.filter(r => r.isActive);
  const inactiveReminders = reminders.filter(r => !r.isActive);

  return (
    <>
      <Header />
      <div className="page-container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '30px', fontSize: '32px' }}>📊 Your Complete History</h2>

        {/* Profile Information Section */}
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          marginBottom: '30px'
        }}>
          <h3 style={{ 
            fontSize: '24px', 
            marginBottom: '20px', 
            color: '#2d3748',
            borderBottom: '3px solid #667eea',
            paddingBottom: '10px'
          }}>
            👤 Profile Information
          </h3>
          {userData ? (
            <div style={{ display: 'grid', gap: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Name:</strong>
                <span style={{ color: '#2d3748' }}>{userData.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Email:</strong>
                <span style={{ color: '#2d3748' }}>{userData.email}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Account Created:</strong>
                <span style={{ color: '#2d3748' }}>{new Date(userData.createdAt).toLocaleDateString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Total Reminders:</strong>
                <span style={{ color: '#667eea', fontWeight: '600' }}>{reminders.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Active Reminders:</strong>
                <span style={{ color: '#48bb78', fontWeight: '600' }}>{activeReminders.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
                <strong style={{ color: '#4a5568' }}>Inactive Reminders:</strong>
                <span style={{ color: '#cbd5e0', fontWeight: '600' }}>{inactiveReminders.length}</span>
              </div>
            </div>
          ) : (
            <p>No profile data available</p>
          )}
        </div>

        {/* All Reminders History Section */}
        <div style={{
          background: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          marginBottom: '30px'
        }}>
          <h3 style={{ 
            fontSize: '24px', 
            marginBottom: '20px', 
            color: '#2d3748',
            borderBottom: '3px solid #667eea',
            paddingBottom: '10px'
          }}>
            💊 All Reminders History ({reminders.length})
          </h3>

          {reminders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#718096' }}>
              <p style={{ fontSize: '48px', margin: '0' }}>📭</p>
              <p style={{ fontSize: '18px', marginTop: '20px' }}>No reminders found in your history</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {reminders.map((reminder, index) => (
                <div
                  key={reminder._id}
                  style={{
                    padding: '20px',
                    background: reminder.isActive ? '#f0fff4' : '#f7fafc',
                    border: `2px solid ${reminder.isActive ? '#48bb78' : '#e2e8f0'}`,
                    borderRadius: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <span style={{ 
                        background: reminder.isActive ? '#48bb78' : '#cbd5e0',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}>
                        {reminder.isActive ? '✓ ACTIVE' : '○ INACTIVE'}
                      </span>
                      <span style={{ color: '#a0aec0', fontSize: '14px' }}>
                        #{index + 1}
                      </span>
                    </div>
                    <h4 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '20px' }}>
                      💊 {reminder.tabletName}
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                      <div>
                        <strong style={{ color: '#4a5568', fontSize: '14px' }}>Dosage:</strong>
                        <p style={{ margin: '5px 0 0 0', color: '#2d3748', fontSize: '16px' }}>{reminder.dosage}</p>
                      </div>
                      <div>
                        <strong style={{ color: '#4a5568', fontSize: '14px' }}>Time:</strong>
                        <p style={{ margin: '5px 0 0 0', color: '#667eea', fontSize: '16px', fontWeight: '600' }}>
                          🕐 {reminder.timing}
                        </p>
                      </div>
                      <div>
                        <strong style={{ color: '#4a5568', fontSize: '14px' }}>Created:</strong>
                        <p style={{ margin: '5px 0 0 0', color: '#2d3748', fontSize: '14px' }}>
                          {new Date(reminder.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <strong style={{ color: '#4a5568', fontSize: '14px' }}>ID:</strong>
                        <p style={{ margin: '5px 0 0 0', color: '#a0aec0', fontSize: '12px', fontFamily: 'monospace' }}>
                          {reminder._id}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Statistics Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px',
            borderRadius: '12px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
          }}>
            <p style={{ fontSize: '48px', margin: '0 0 10px 0' }}>{reminders.length}</p>
            <p style={{ fontSize: '16px', margin: 0, opacity: 0.9 }}>Total Reminders</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            padding: '30px',
            borderRadius: '12px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(72, 187, 120, 0.4)'
          }}>
            <p style={{ fontSize: '48px', margin: '0 0 10px 0' }}>{activeReminders.length}</p>
            <p style={{ fontSize: '16px', margin: 0, opacity: 0.9 }}>Active</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #718096 0%, #4a5568 100%)',
            padding: '30px',
            borderRadius: '12px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(113, 128, 150, 0.4)'
          }}>
            <p style={{ fontSize: '48px', margin: '0 0 10px 0' }}>{inactiveReminders.length}</p>
            <p style={{ fontSize: '16px', margin: 0, opacity: 0.9 }}>Inactive</p>
          </div>
        </div>
      </div>
    </>
  );
}
