/**
 * Task 4 — RsvpSummary Component
 * Displays live guest counts and state batching diagnostics.
 */
function RsvpSummary({ guests, rsvpToggleCount, lastAction }) {
  const totalGuests = guests.length;
  const confirmedGuests = guests.filter((guest) => guest.confirmed).length;
  const unconfirmedGuests = totalGuests - confirmedGuests;
  const rsvpGuests = guests.filter((guest) => guest.rsvp).length;

  return (
    <section className="panel summary-panel" aria-labelledby="summary-heading">
      <div className="panel-header">
        <h2 id="summary-heading">Event Summary</h2>
        <span className="task-tag">Task 4</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="stat-label">Total Guests</span>
          <strong className="stat-value">{totalGuests}</strong>
        </div>

        <div className="stat-card stat-confirmed">
          <span className="stat-label">Confirmed Guests</span>
          <strong className="stat-value">{confirmedGuests}</strong>
        </div>

        <div className="stat-card stat-unconfirmed">
          <span className="stat-label">Unconfirmed Guests</span>
          <strong className="stat-value">{unconfirmedGuests}</strong>
        </div>

        <div className="stat-card stat-rsvp">
          <span className="stat-label">RSVP&apos;d Guests</span>
          <strong className="stat-value">{rsvpGuests}</strong>
        </div>
      </div>

      <div className="batching-bar">
        <span>
          <strong>RSVP Toggles:</strong> {rsvpToggleCount}
        </span>
        <span className="last-action">
          <strong>Last Action:</strong> {lastAction}
        </span>
      </div>
    </section>
  );
}

export default RsvpSummary;
