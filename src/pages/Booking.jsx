import { useEffect, useState } from 'react';
import { collection, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase-config';
import { useAuth } from '../auth-context';

export default function Booking() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const q = query(collection(db, 'bookings'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      const bookingData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBookings(bookingData);
    };

    if (user) fetchBookings();
  }, [user]);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'bookings', id));
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const formatDate = (str) => {
    if (!str) return '—';
    const date = new Date(str);
    return date.toLocaleDateString('uk-UA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <main className="booking-container">
      <h2 className="booking-title">Ваші бронювання</h2>
      {bookings.length === 0 ? (
        <p className="no-bookings">Немає активних бронювань.</p>
      ) : (
        <ul className="booking-list">
          {bookings.map((item) => (
            <li key={item.id} className="booking-item">
              {item.imageUrl && (
                <img src={item.imageUrl} alt={item.car} className="car-image" />
              )}
              <h3>{item.car}</h3>
              <p><strong>Ім’я:</strong> {item.fullName}</p>
              <p><strong>Період:</strong> {formatDate(item.startDate)} — {formatDate(item.endDate)}</p>
              <p><strong>Картка:</strong> **** {item.cardEnding}</p>
              <button className="delete-button" onClick={() => handleDelete(item.id)}>
                Видалити
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
