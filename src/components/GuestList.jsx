import { useState } from "react";

/**
 * Tasks 2, 3, 6, 7, 8 — GuestList Component
 * Renders guest cards with Confirm/Unconfirm, RSVP toggle, inline Edit mode,
 * Remove action, conditional empty-state rendering, and conditional styling.
 */
function GuestList({
  guests,
  onToggleConfirm,
  onToggleRsvp,
  onRemoveGuest,
  onUpdateGuest,
}) {
  // Task 7: Track which guest is currently in inline edit mode
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editError, setEditError] = useState("");

  const startEditing = (guest) => {
    setEditingId(guest.id);
    setEditName(guest.name);
    setEditEmail(guest.email);
    setEditError("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName("");
    setEditEmail("");
    setEditError("");
  };

  const handleSave = (id) => {
    const trimmedName = editName.trim();
    const trimmedEmail = editEmail.trim();

    if (!trimmedName || !trimmedEmail) {
      setEditError("Name and email cannot be empty.");
      return;
    }

    onUpdateGuest(id, {
      name: trimmedName,
      email: trimmedEmail,
    });
    cancelEditing();
  };

  return (
    <section className="panel list-panel" aria-labelledby="guest-list-heading">
      <div className="panel-header">
        <h2 id="guest-list-heading">Guest List ({guests.length})</h2>
        <span className="task-tag">Tasks 2, 3, 6, 7, 8</span>
      </div>

      {/* Task 8: Conditional Rendering for empty guest list */}
      {guests.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">No guests added yet.</p>
          <p className="empty-state-subtitle">
            Use the form above to invite someone!
          </p>
        </div>
      ) : (
        <ul className="guest-list">
          {guests.map((guest) => {
            const isEditing = editingId === guest.id;

            // Task 8: Conditional Styling for confirmed vs. unconfirmed guests
            const cardClass = `guest-card ${
              guest.confirmed
                ? "guest-card--confirmed"
                : "guest-card--unconfirmed"
            }`;

            return (
              <li key={guest.id} className={cardClass}>
                {isEditing ? (
                  /* Task 7: Inline Edit Mode */
                  <div className="edit-mode">
                    <div className="edit-fields">
                      <div className="form-field">
                        <label htmlFor={`edit-name-${guest.id}`}>Name</label>
                        <input
                          id={`edit-name-${guest.id}`}
                          type="text"
                          value={editName}
                          onChange={(e) => {
                            setEditName(e.target.value);
                            if (editError) setEditError("");
                          }}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor={`edit-email-${guest.id}`}>Email</label>
                        <input
                          id={`edit-email-${guest.id}`}
                          type="email"
                          value={editEmail}
                          onChange={(e) => {
                            setEditEmail(e.target.value);
                            if (editError) setEditError("");
                          }}
                        />
                      </div>
                    </div>

                    {editError && (
                      <p className="form-error" role="alert">
                        {editError}
                      </p>
                    )}

                    <div className="edit-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSave(guest.id)}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={cancelEditing}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Standard Guest Card View */
                  <div className="guest-card-content">
                    <div className="guest-info">
                      <div className="guest-title-row">
                        <h3 className="guest-name">{guest.name}</h3>
                        <div className="badge-group">
                          <span
                            className={`badge ${
                              guest.confirmed
                                ? "badge-confirmed"
                                : "badge-unconfirmed"
                            }`}
                          >
                            {guest.confirmed ? "Confirmed" : "Unconfirmed"}
                          </span>
                          <span
                            className={`badge ${
                              guest.rsvp ? "badge-attending" : "badge-declined"
                            }`}
                          >
                            {guest.rsvp ? "Attending" : "Not Attending"}
                          </span>
                        </div>
                      </div>
                      <p className="guest-email">{guest.email}</p>
                    </div>

                    <div className="guest-actions">
                      {/* Task 2: Confirm / Unconfirm Toggle */}
                      <button
                        type="button"
                        className={`btn ${
                          guest.confirmed ? "btn-outline" : "btn-confirm"
                        }`}
                        onClick={() => onToggleConfirm(guest.id)}
                      >
                        {guest.confirmed ? "Unconfirm" : "Confirm"}
                      </button>

                      {/* Task 3: RSVP Tracking Toggle */}
                      <button
                        type="button"
                        className={`btn ${
                          guest.rsvp ? "btn-rsvp-active" : "btn-rsvp"
                        }`}
                        onClick={() => onToggleRsvp(guest.id)}
                      >
                        {guest.rsvp ? "RSVP: Attending" : "RSVP: Not Attending"}
                      </button>

                      {/* Task 7: Edit Guest Info */}
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => startEditing(guest)}
                      >
                        Edit
                      </button>

                      {/* Task 6: Remove Guest */}
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onRemoveGuest(guest.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default GuestList;
