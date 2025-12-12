import React, { useState } from 'react';
import { Check, X, Edit2, Trash2, Save, UserCheck, UserX } from 'lucide-react';

const GuestItem = ({ guest, onToggleConfirmation, onToggleRSVP, onRemove, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(guest.name);
  const [editedEmail, setEditedEmail] = useState(guest.email);

  const handleSave = () => {
    onUpdate(guest.id, { name: editedName, email: editedEmail });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(guest.name);
    setEditedEmail(guest.email);
    setIsEditing(false);
  };

  return (
    <div className={`guest-card ${guest.isConfirmed ? 'confirmed' : ''} ${guest.rsvp ? 'rsvp-yes' : 'rsvp-pending'}`}>
      <div className="guest-info">
        {isEditing ? (
          <div className="edit-mode">
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              className="edit-input"
            />
            <input
              type="email"
              value={editedEmail}
              onChange={(e) => setEditedEmail(e.target.value)}
              className="edit-input"
            />
            <div className="edit-actions">
              <button onClick={handleSave} className="btn-icon btn-save" title="Save">
                <Save size={16} />
              </button>
              <button onClick={handleCancel} className="btn-icon btn-cancel" title="Cancel">
                <X size={16} />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="guest-details">
              <h3>{guest.name}</h3>
              <p>{guest.email}</p>
            </div>
            <div className="guest-status">
              <span className={`status-badge ${guest.isConfirmed ? 'status-confirmed' : 'status-unconfirmed'}`}>
                {guest.isConfirmed ? 'Confirmed' : 'Not Confirmed'}
              </span>
              <span className={`status-badge ${guest.rsvp ? 'status-rsvp' : 'status-no-rsvp'}`}>
                {guest.rsvp ? 'RSVP: Yes' : 'RSVP: Pending'}
              </span>
            </div>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="guest-actions">
          <button 
            onClick={() => onToggleConfirmation(guest.id)} 
            className={`btn-action ${guest.isConfirmed ? 'btn-unconfirm' : 'btn-confirm'}`}
            title={guest.isConfirmed ? "Unconfirm" : "Confirm"}
          >
            {guest.isConfirmed ? <UserX size={18} /> : <UserCheck size={18} />}
          </button>
          
          <button 
            onClick={() => onToggleRSVP(guest.id)} 
            className={`btn-action ${guest.rsvp ? 'btn-rsvp-cancel' : 'btn-rsvp'}`}
            title="Toggle RSVP"
          >
            {guest.rsvp ? <X size={18} /> : <Check size={18} />}
          </button>

          <button onClick={() => setIsEditing(true)} className="btn-action btn-edit" title="Edit">
            <Edit2 size={18} />
          </button>
          
          <button onClick={() => onRemove(guest.id)} className="btn-action btn-delete" title="Remove">
            <Trash2 size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GuestItem;
