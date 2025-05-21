import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase-config';
import { useAuth } from '../auth-context';

export default function Booking() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const q = query(collection(db, 'bookings'), where('userId', '==', user.uid));
      const snapshot = await getDocs(q);
      setBookings(snapshot.docs.map(doc => doc.data()));
    };

    if (user) fetchBookings();
  }, [user]);

  const formatDate = (str) => {
    if (!str) return '—';
    const date = new Date(str);
    return date.toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <main>
      <h2>Ваші бронювання</h2>
      <ul>
        {bookings.map((item, idx) => (
          <li key={idx}>
            <p><strong>Авто:</strong> {item.car}</p>
            <p><strong>Ім’я:</strong> {item.fullName}</p>
            <p><strong>Період:</strong> {formatDate(item.startDate)} — {formatDate(item.endDate)}</p>
            <p><strong>Картка:</strong> **** {item.cardEnding}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
