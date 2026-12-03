import { useEffect, useState } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";
import RsvpSummary from "./components/RsvpSummary";
import "./App.css";

// Initial static guest data (Data Model: id, name, email, confirmed, rsvp)
const INITIAL_GUESTS = [
  {
    id: 1,
    name: "Amina Tariq",
    email: "amina.tariq@example.com",
    confirmed: true,
    rsvp: true,
  },
  {
    id: 2,
    name: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
    confirmed: false,
    rsvp: true,
  },
  {
    id: 3,
    name: "Sara Malik",
    email: "sara.malik@example.com",
    confirmed: true,
    rsvp: false,
  },
  {
    id: 4,
    name: "Omar Farooq",
    email: "omar.farooq@example.com",
    confirmed: false,
    rsvp: false,
  },
];

function App() {
  const [guests, setGuests] = useState(INITIAL_GUESTS);

  // Task 4: Additional states updated alongside guests to demonstrate React state batching
  const [rsvpToggleCount, setRsvpToggleCount] = useState(0);
  const [lastAction, setLastAction] = useState("Loaded initial guest list");

  // Task 4: Console log to demonstrate React batches multiple state updates into a single re-render
  console.log("App rendered");

  // Task 5: Observe committed state after React finishes rendering
  useEffect(() => {
    console.log("Inside useEffect (updated state):", guests);
  }, [guests]);

  // Task 1: Add a new guest immutably
  const handleAddGuest = (newGuest) => {
    setGuests((prevGuests) => [newGuest, ...prevGuests]);
    setLastAction(`Added ${newGuest.name}`);
  };

  // Task 2: Toggle confirmed status immutably using .map()
  const handleToggleConfirm = (id) => {
    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, confirmed: !guest.confirmed } : guest
      )
    );
    setLastAction(`Toggled confirmation for guest #${id}`);
  };

  // Task 3, Task 4 & Task 5: Toggle RSVP with multiple batched state updates + stale state log
  const handleToggleRsvp = (id) => {
    const targetGuest = guests.find((guest) => guest.id === id);
    const nextRsvpLabel = targetGuest?.rsvp ? "Not Attending" : "Attending";

    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, rsvp: !guest.rsvp } : guest
      )
    );

    // Task 4: Multiple state updates in the same handler (batched into 1 render by React)
    setRsvpToggleCount((prevCount) => prevCount + 1);
    setLastAction(
      `RSVP set to ${nextRsvpLabel} for ${targetGuest?.name ?? "guest"} at ${new Date().toLocaleTimeString()}`
    );

    // Task 5: Demonstrates that state variables still hold the previous value immediately after setState
    console.log("Immediately after setState (stale state):", guests);
  };

  // Task 6: Remove guest immutably using .filter()
  const handleRemoveGuest = (id) => {
    const removedGuest = guests.find((guest) => guest.id === id);
    setGuests((prevGuests) => prevGuests.filter((guest) => guest.id !== id));
    setLastAction(`Removed ${removedGuest?.name ?? "guest"}`);
  };

  // Task 7: Update guest name and email immutably using .map()
  const handleUpdateGuest = (id, updatedFields) => {
    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, ...updatedFields } : guest
      )
    );
    setLastAction(`Updated info for ${updatedFields.name}`);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="course-kicker">CS-344 Web Engineering · Lab 12</p>
          <h1>Event Planner App</h1>
          <p className="app-subtitle">
            Manage event invitations, confirmations, and live RSVP tracking.
          </p>
        </div>
      </header>

      <main className="app-main">
        <GuestForm onAddGuest={handleAddGuest} />

        <RsvpSummary
          guests={guests}
          rsvpToggleCount={rsvpToggleCount}
          lastAction={lastAction}
        />

        <GuestList
          guests={guests}
          onToggleConfirm={handleToggleConfirm}
          onToggleRsvp={handleToggleRsvp}
          onRemoveGuest={handleRemoveGuest}
          onUpdateGuest={handleUpdateGuest}
        />
      </main>
    </div>
  );
}

export default App;
