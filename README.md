# CS-344: Web Engineering — Lab 12: Adding Interactivity in React (Event Planner App)

- **Course:** CS-344 Web Engineering
- **Class:** BESE-15B
- **Instructor:** Dr. Khurrum Shahzad
- **Lab:** Lab 12 — Adding Interactivity in React

## Project Overview

The **Event Planner App** is a modular React application built with **Vite** that demonstrates interactive state management, immutable array updates, React state batching, and `useEffect` lifecycle observation. Users can invite guests, confirm or unconfirm invitations, toggle RSVP attendance, edit guest details inline, remove guests, and monitor live event statistics.

## Implemented Lab Tasks (Tasks 1–8)

### Hour 1: User Interactions & State Basics
- **Task 1 — `GuestForm` (`src/components/GuestForm.jsx`):** Controlled `name` and `email` inputs using `useState`, prevents default form submission, validates non-empty fields, logs `"Form Submitted:"` with the new guest object to the console, passes the guest up to `App.jsx` via `onAddGuest`, and resets the form.
- **Task 2 — `GuestList` (`src/components/GuestList.jsx`):** Renders the guest list passed from `App.jsx` and provides a **Confirm / Unconfirm** toggle button that immutably updates `confirmed` via `onToggleConfirm`.

### Hour 2: Deep Dive into State Updates & Batching
- **Task 3 — RSVP Tracking:** Each guest card includes an **RSVP: Attending / Not Attending** toggle button that immutably updates the guest's `rsvp` boolean using `.map()`.
- **Task 4 — `RsvpSummary` & State Batching (`src/components/RsvpSummary.jsx`):** Displays live counts for **Total Guests**, **Confirmed Guests**, **Unconfirmed Guests**, and **RSVP'd Guests**. Toggling RSVP triggers multiple state updates (`guests`, `rsvpToggleCount`, and `lastAction`) in the same handler, with `console.log("App rendered")` demonstrating that React batches them into a single re-render.
- **Task 5 — Delayed State Update (`useEffect`):** Logs `console.log("Immediately after setState (stale state):", guests)` immediately after `setGuests(...)` inside `handleToggleRsvp`, paired with a `useEffect` hook watching `guests` that logs `console.log("Inside useEffect (updated state):", guests)` once React commits the update.

### Hour 3: Working with Arrays & Final Touches
- **Task 6 — Remove Guest:** **Remove** button on each guest card calls `handleRemoveGuest` in `App.jsx`, which immutably removes the guest by `id` using `.filter()`.
- **Task 7 — Update Guest Info (Edit Mode):** **Edit** button switches a specific guest card into inline edit mode for both **Name** and **Email** with **Save** and **Cancel** buttons, updating the guest immutably via `.map()`.
- **Task 8 — UX Enhancements:**
  - **Conditional Rendering:** Displays a friendly empty-state message (*"No guests added yet. Use the form above to invite someone!"*) when the guest list is empty.
  - **Conditional Styling:** Distinct green styling and `"Confirmed"` badge for confirmed guests vs. amber styling and `"Unconfirmed"` badge for unconfirmed guests, along with `"Attending"` / `"Not Attending"` RSVP badges.

## Project Structure

```text
e:\lab12-web
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components/
        ├── GuestForm.jsx
        ├── GuestList.jsx
        └── RsvpSummary.jsx
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (e.g., `http://localhost:5173/`).
4. Open **Browser DevTools Console (`F12`)** to inspect the console output for:
   - **Task 1:** `"Form Submitted:"` when adding a guest.
   - **Task 4:** `"App rendered"` demonstrating batched state updates on RSVP toggle.
   - **Task 5:** `"Immediately after setState (stale state):"` vs. `"Inside useEffect (updated state):"` showing asynchronous state updates.
