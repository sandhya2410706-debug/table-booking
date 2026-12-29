import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/reservations";

export default function MyBookings({ token, refresh }) {
  const [bookings, setBookings] = useState([]);
  const [cancelled, setCancelled] = useState(0);

  useEffect(() => {
    fetch(`${API}/mine`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : []))
      .then(setBookings)
      .catch(() => setBookings([]));
  }, [token, refresh, cancelled]);

  async function cancel(id) {
    await fetch(`${API}/${id}/cancel`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    setCancelled((n) => n + 1);
  }

  return (
    <>
      <h2>My bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <p key={b.id}>
          {new Date(b.startTime).toLocaleString("en-IN")}, table {b.table.number},{" "}
          {b.partySize} people, {b.status}{" "}
          {b.status === "BOOKED" && <button onClick={() => cancel(b.id)}>Cancel</button>}
        </p>
      ))}
    </>
  );
}