import { useState } from "react";
import MyBookings from "./MyBookings.jsx";

export default function Book({ token, logout }) {
  const [time, setTime] = useState("");
  const [size, setSize] = useState(2);
  const [message, setMessage] = useState("");

  async function book(e) {
    e.preventDefault();
    setMessage("Booking...");
    try {
      const res = await fetch("http://localhost:5000/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          startTime: new Date(time).toISOString(),
          partySize: Number(size),
        }),
      });
      if (res.status === 401) return logout(); // token expired
      const data = await res.json();
      setMessage(res.ok ? "Your table is booked!" : data.error);
    } catch {
      setMessage("Cannot reach the server");
    }
  }

  return (
    <>
      <h1>Book a table</h1>
      <form onSubmit={book}>
        <input type="datetime-local" value={time} onChange={(e) => setTime(e.target.value)} required />
        <input type="number" min="1" max="6" value={size} onChange={(e) => setSize(e.target.value)} required />
        <button>Book table</button>
      </form>
      <p>{message}</p>
            <MyBookings token={token} refresh={message} />
      <button className="link" onClick={logout}>Log out</button>
    </>
  );
}