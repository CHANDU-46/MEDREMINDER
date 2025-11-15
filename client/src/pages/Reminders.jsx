import React, { useEffect, useState } from 'react';
import api from '../api/api';
import Header from '../components/Header';

export default function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    tabletName: '',
    dosage: '',
    timing: ''
  });
  const [showForm, setShowForm] = useState(false);

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Fetch reminders from backend
  async function fetchReminders() {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/reminders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReminders(res.data || []);
      
      // Set up notifications for all active reminders
      if (res.data && res.data.length > 0) {
        setupNotifications(res.data);
      }
    } catch (err) {
      console.error(err);
      alert('Could not load reminders');
    } finally {
      setLoading(false);
    }
  }

  // Setup browser notifications for reminders
  function setupNotifications(remindersList) {
    remindersList.forEach(reminder => {
      if (reminder.isActive) {
        scheduleNotification(reminder);
      }
    });
  }

  // Schedule notification for a specific reminder
  function scheduleNotification(reminder) {
    const now = new Date();
    const [hours, minutes] = reminder.timing.split(':');
    const reminderTime = new Date();
    reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // If the time has passed today, schedule for tomorrow
    if (reminderTime <= now) {
      reminderTime.setDate(reminderTime.getDate() + 1);
    }

    const timeUntilReminder = reminderTime - now;

    setTimeout(() => {
      showNotification(reminder);
      // Reschedule for next day
      setTimeout(() => scheduleNotification(reminder), 24 * 60 * 60 * 1000);
    }, timeUntilReminder);
  }

  // Show browser notification
  function showNotification(reminder) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('💊 Medication Reminder', {
        body: `Time to take ${reminder.tabletName} - ${reminder.dosage}`,
        icon: '/pill-icon.png',
        badge: '/pill-icon.png',
        tag: reminder._id,
        requireInteraction: true
      });

      // Also play a sound (optional)
      const audio = new Audio('/notification-sound.mp3');
      audio.play().catch(err => console.log('Could not play sound:', err));
    }
  }

  // Handle form input changes
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!formData.tabletName || !formData.dosage || !formData.timing) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await api.post('/reminders', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      setReminders([res.data, ...reminders]);
      scheduleNotification(res.data);
      
      // Reset form
      setFormData({ tabletName: '', dosage: '', timing: '' });
      setShowForm(false);
      alert('Reminder added successfully!');
    } catch (err) {
      console.error(err);
      alert('Could not add reminder');
    }
  }

  // Delete a reminder
  async function deleteReminder(id) {
    if (!window.confirm('Are you sure you want to delete this reminder?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await api.delete(`/reminders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      setReminders(reminders.filter(r => r._id !== id));
      alert('Reminder deleted successfully!');
    } catch (err) {
      console.error(err);
      alert('Could not delete reminder');
    }
  }

  // Toggle reminder active status
  async function toggleReminder(id, currentStatus) {
    try {
      const token = localStorage.getItem('token');
      const res = await api.put(`/reminders/${id}`, 
        { isActive: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setReminders(reminders.map(r => r._id === id ? res.data : r));
      
      if (!currentStatus) {
        scheduleNotification(res.data);
      }
    } catch (err) {
      console.error(err);
      alert('Could not update reminder');
    }
  }

  useEffect(() => {
    fetchReminders();
  }, []);

  if (loading) return (
    <>
      <Header />
      <div className="page-container">
        <p>Loading reminders...</p>
      </div>
    </>
  );

  return (
    <>
      <Header />
      <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: 0 }}>💊 Medication Reminders</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {showForm ? '✕ Cancel' : '+ Add Reminder'}
          </button>
        </div>

        {showForm && (
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            marginBottom: '30px'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#2d3748' }}>Add New Reminder</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
                  Tablet Name
                </label>
                <input
                  type="text"
                  name="tabletName"
                  value={formData.tabletName}
                  onChange={handleChange}
                  placeholder="e.g., Aspirin"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '2px solid #e2e8f0',
                    fontSize: '16px',
                    transition: 'border 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
                  Dosage
                </label>
                <input
                  type="text"
                  name="dosage"
                  value={formData.dosage}
                  onChange={handleChange}
                  placeholder="e.g., 500mg"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '2px solid #e2e8f0',
                    fontSize: '16px',
                    transition: 'border 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
                  Time
                </label>
                <input
                  type="time"
                  name="timing"
                  value={formData.timing}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '2px solid #e2e8f0',
                    fontSize: '16px',
                    transition: 'border 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '18px',
                  fontWeight: '600',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                Save Reminder
              </button>
            </form>
          </div>
        )}

        {reminders.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '60px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <p style={{ fontSize: '48px', margin: '0 0 20px 0' }}>💊</p>
            <p style={{ color: '#718096', fontSize: '18px' }}>No reminders yet. Add your first reminder!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {reminders.map((reminder) => (
              <div
                key={reminder._id}
                style={{
                  background: 'white',
                  padding: '24px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: reminder.isActive ? 1 : 0.6,
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 10px 0', color: '#2d3748', fontSize: '22px' }}>
                    💊 {reminder.tabletName}
                  </h3>
                  <p style={{ margin: '0 0 8px 0', color: '#4a5568', fontSize: '16px' }}>
                    <strong>Dosage:</strong> {reminder.dosage}
                  </p>
                  <p style={{ margin: 0, color: '#667eea', fontSize: '18px', fontWeight: '600' }}>
                    🕐 {reminder.timing}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <button
                    onClick={() => toggleReminder(reminder._id, reminder.isActive)}
                    style={{
                      background: reminder.isActive ? '#48bb78' : '#cbd5e0',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    {reminder.isActive ? '✓ Active' : '○ Inactive'}
                  </button>
                  <button
                    onClick={() => deleteReminder(reminder._id)}
                    style={{
                      background: '#f56565',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}