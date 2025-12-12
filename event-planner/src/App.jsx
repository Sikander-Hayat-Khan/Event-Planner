import React, { useState, useEffect } from 'react';
import GuestForm from './components/GuestForm';
import GuestList from './components/GuestList';
import { Calendar, Users, CheckCircle, XCircle } from 'lucide-react';
import './App.css';

function App() {
  const [guests, setGuests] = useState(() => {
    const savedGuests = localStorage.getItem('event-planner-guests');
    return savedGuests ? JSON.parse(savedGuests) : [
      { id: 1, name: 'Imran Khan', email: 'Imran@pti.com', isConfirmed: false, rsvp: true },
      { id: 2, name: 'Farhan Sial', email: 'Farhan@gmail.com', isConfirmed: true, rsvp: false },
      { id: 3, name: 'Jawad Ahmad', email: 'Jawad@gmail.com', isConfirmed: false, rsvp: false },
    ];
  });

  // Task 5: Debug delayed state update issue & Persist to LocalStorage
  useEffect(() => {
    console.log('Current guests state:', guests);
    localStorage.setItem('event-planner-guests', JSON.stringify(guests));
  }, [guests]);

  const addGuest = (newGuestData) => {
    const newGuest = {
      id: Date.now(),
      ...newGuestData,
      isConfirmed: false,
      rsvp: false,
    };
    setGuests([...guests, newGuest]);
  };

  const toggleConfirmation = (id) => {
    setGuests(guests.map(guest => 
      guest.id === id ? { ...guest, isConfirmed: !guest.isConfirmed } : guest
    ));
  };

  const toggleRSVP = (id) => {
    // Task 3 & 4: Update object immutably and demonstrate batching (implicitly handled by React 18+)
    setGuests(guests.map(guest => 
      guest.id === id ? { ...guest, rsvp: !guest.rsvp } : guest
    ));
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(guest => guest.id !== id));
  };

  const updateGuest = (id, updatedData) => {
    setGuests(guests.map(guest => 
      guest.id === id ? { ...guest, ...updatedData } : guest
    ));
  };

  // Task 4: Display RSVP summary
  const totalGuests = guests.length;
  const confirmedGuests = guests.filter(g => g.isConfirmed).length;
  const rsvpGuests = guests.filter(g => g.rsvp).length;
  const pendingRsvp = totalGuests - rsvpGuests;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <Calendar className="header-icon" size={32} />
          <h1>Event Planner</h1>
        </div>
        <p className="header-subtitle">Manage your guest list and RSVPs efficiently</p>
      </header>

      <main className="main-content">
        <div className="dashboard-grid">
          <div className="stats-card">
            <div className="stat-item">
              <Users size={24} className="stat-icon total" />
              <div className="stat-info">
                <span className="stat-value">{totalGuests}</span>
                <span className="stat-label">Total Guests</span>
              </div>
            </div>
            <div className="stat-item">
              <CheckCircle size={24} className="stat-icon confirmed" />
              <div className="stat-info">
                <span className="stat-value">{confirmedGuests}</span>
                <span className="stat-label">Confirmed</span>
              </div>
            </div>
            <div className="stat-item">
              <CheckCircle size={24} className="stat-icon rsvp" />
              <div className="stat-info">
                <span className="stat-value">{rsvpGuests}</span>
                <span className="stat-label">RSVP'd</span>
              </div>
            </div>
            <div className="stat-item">
              <XCircle size={24} className="stat-icon pending" />
              <div className="stat-info">
                <span className="stat-value">{pendingRsvp}</span>
                <span className="stat-label">Pending</span>
              </div>
            </div>
          </div>

          <div className="content-layout">
            <aside className="sidebar">
              <GuestForm onAddGuest={addGuest} />
            </aside>
            
            <section className="list-section">
              <div className="list-header">
                <h2>Guest List</h2>
                <span className="badge">{totalGuests} Guests</span>
              </div>
              <GuestList 
                guests={guests}
                onToggleConfirmation={toggleConfirmation}
                onToggleRSVP={toggleRSVP}
                onRemove={removeGuest}
                onUpdate={updateGuest}
              />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
