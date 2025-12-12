import React, { useState } from 'react';
import { UserPlus, Mail, User } from 'lucide-react';

const GuestForm = ({ onAddGuest }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    
    onAddGuest({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="guest-form">
      <h2>Add New Guest</h2>
      <div className="form-group">
        <div className="input-wrapper">
          <User size={18} className="input-icon" />
          <input
            type="text"
            placeholder="Guest Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="form-group">
        <div className="input-wrapper">
          <Mail size={18} className="input-icon" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>
      <button type="submit" className="btn-add">
        <UserPlus size={18} />
        Add Guest
      </button>
    </form>
  );
};

export default GuestForm;
