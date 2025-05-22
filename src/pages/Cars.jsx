import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore';
import { db } from '../firebase-config';
import { useAuth } from '../auth-context'; // Потрібен контекст авторизації, де є user

export default function Cars() {
  const { user } = useAuth(); // Отримуємо залогіненого користувача
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState({
    price: '',
    transmission: '',
    available: ''
  });
  const [bookingCar, setBookingCar] = useState(null);
  const [form, setForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    fullName: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      const carsSnapshot = await getDocs(collection(db, 'cars'));
      setCars(carsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
      setBookings(bookingsSnapshot.docs.map(doc => doc.data()));
    };

    fetchData();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleBook = (car) => {
    setBookingCar(car);
  };

  const isCarBooked = (carId, start, end) => {
    const sDate = new Date(start);
    const eDate = new Date(end);

    return bookings.some(b => {
      if (b.carId !== carId) return false;

      const bStart = new Date(b.startDate);
      const bEnd = new Date(b.endDate);

      return sDate <= bEnd && eDate >= bStart;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.startDate || !form.endDate) {
      alert('Виберіть дату початку і завершення оренди.');
      return;
    }

    const cardEnding = form.cardNumber.slice(-4);

    const bookingData = {
      carId: bookingCar.id,
      car: bookingCar.car,
      fullName: form.fullName,
      userId: user.uid,
      startDate: form.startDate,
      endDate: form.endDate,
      cardEnding
    };

    try {
      await addDoc(collection(db, 'bookings'), bookingData);
      alert(`Авто ${bookingCar.car} заброньовано!`);
      setBookings(prev => [...prev, bookingData]);
      setBookingCar(null);
      setForm({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        fullName: '',
        startDate: '',
        endDate: ''
      });
    } catch (err) {
      console.error('Помилка при збереженні бронювання:', err);
      alert('Помилка бронювання. Спробуйте ще раз.');
    }
  };

  const filteredCars = cars.filter(car => {
    const matchPrice = filters.price === '' || car.price <= parseInt(filters.price);
    const matchTransmission = filters.transmission === '' || car.Transmission === filters.transmission;
    const matchAvailability = filters.available === '' ||
      (filters.available === 'true' ? car.Available > 0 : car.Available === 0);
    return matchPrice && matchTransmission && matchAvailability;
  });

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Автомобілі</h1>

      <section className="filters mb-6" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <label>
          Ціна:
          <input type="number" name="price" value={filters.price} onChange={handleFilterChange} />
        </label>
        <label>
          Трансмісія:
          <select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
            <option value="">Будь-яка</option>
            <option value="Automatic">Автомат</option>
            <option value="Manual">Механіка</option>
          </select>
        </label>
        <label>
          Наявність:
          <select name="available" value={filters.available} onChange={handleFilterChange}>
            <option value="">Будь-яка</option>
            <option value="true">В наявності</option>
            <option value="false">Недоступні</option>
          </select>
        </label>
      </section>

      <section style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {filteredCars.map(car => {
          const alreadyBooked = isCarBooked(car.id, form.startDate, form.endDate);

          return (
            <div key={car.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
              <img src={car.photo || ''} alt={car.car} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <h3>{car.car}</h3>
              <p>{car.description}</p>
              <p><strong>{car.price}$</strong> / день</p>
              <p>Трансмісія: {car.Transmission}</p>
              <p>Доступно: {car.Available}</p>

              <label>
                Початок:
                <input type="date" name="startDate" value={form.startDate} onChange={handleInputChange} />
              </label>
              <label>
                Кінець:
                <input type="date" name="endDate" value={form.endDate} onChange={handleInputChange} />
              </label>

              <button
                disabled={car.Available === 0 || alreadyBooked}
                onClick={() => handleBook(car)}
                style={{
                  marginTop: '0.5rem',
                  backgroundColor: alreadyBooked ? '#9ca3af' : '#2563eb',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  border: 'none',
                  cursor: alreadyBooked ? 'not-allowed' : 'pointer'
                }}
              >
                {alreadyBooked ? 'Заброньовано' : 'Забронювати'}
              </button>
            </div>
          );
        })}
      </section>

      {/* Модальне вікно */}
      {bookingCar && (
        <div className="modal" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: '#00000077', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', width: '400px' }}>
            <h2>Бронювання: {bookingCar.car}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input type="text" name="fullName" value={form.fullName} onChange={handleInputChange} placeholder="ПІБ" required />
              <input type="text" name="cardNumber" value={form.cardNumber} onChange={handleInputChange} placeholder="Номер картки" required pattern="\d{16}" />
              <input type="month" name="expiryDate" value={form.expiryDate} onChange={handleInputChange} required />
              <input type="text" name="cvv" value={form.cvv} onChange={handleInputChange} placeholder="CVV" required pattern="\d{3}" />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button type="submit" style={{ background: '#16a34a', color: 'white', padding: '0.5rem 1rem' }}>Підтвердити</button>
                <button type="button" onClick={() => setBookingCar(null)} style={{ background: '#ef4444', color: 'white', padding: '0.5rem 1rem' }}>Скасувати</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
