const API_BASE = "http://localhost:5000/api";

export const getBookings = async () => {
  const res = await fetch(`${API_BASE}/bookings`);
  return await res.json();
};

export const createBooking = async (booking) => {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking)
  });
  return await res.json();
};
