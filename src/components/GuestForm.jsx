import { useState } from "react";

/**
 * Task 1 — GuestForm Component
 * Controlled form for adding a new guest with Name and Email.
 */
function GuestForm({ onAddGuest }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError("Please enter both a guest name and email address.");
      return;
    }

    const newGuest = {
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      confirmed: false,
      rsvp: false,
    };

    // Task 1: Log submitted form data to the console
    console.log("Form Submitted:", newGuest);

    // Pass new guest up to App.jsx and reset controlled inputs
    onAddGuest(newGuest);
    setName("");
    setEmail("");
    setError("");
  };

  return (
    <section className="panel form-panel" aria-labelledby="add-guest-heading">
      <div className="panel-header">
        <h2 id="add-guest-heading">Invite a Guest</h2>
        <span className="task-tag">Task 1</span>
      </div>

      <form className="guest-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="guest-name">Guest Name</label>
            <input
              id="guest-name"
              type="text"
              placeholder="e.g., Ayesha Khan"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="guest-email">Email Address</label>
            <input
              id="guest-email"
              type="email"
              placeholder="e.g., ayesha@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />
          </div>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Add Guest
          </button>
        </div>
      </form>
    </section>
  );
}

export default GuestForm;
