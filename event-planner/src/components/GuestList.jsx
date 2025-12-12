import React from 'react';
import GuestItem from './GuestItem';
import { Users } from 'lucide-react';

const GuestList = ({ guests, onToggleConfirmation, onToggleRSVP, onRemove, onUpdate }) => {
  if (guests.length === 0) {
    return (
      <div className="empty-state">
        <Users size={48} className="empty-icon" />
        <h3>No guests yet</h3>
        <p>Start by adding some guests to your event.</p>
      </div>
    );
  }

  return (
    <div className="guest-list">
      {guests.map((guest) => (
        <GuestItem
          key={guest.id}
          guest={guest}
          onToggleConfirmation={onToggleConfirmation}
          onToggleRSVP={onToggleRSVP}
          onRemove={onRemove}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default GuestList;
