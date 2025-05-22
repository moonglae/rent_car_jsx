import { auth, db } from '../firebase-config';
import { signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [user] = useAuthState(auth);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchName = async () => {
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserName(docSnap.data().name);
        } else {
          setUserName(user.displayName || '');
        }
      }
    };

    fetchName();
  }, [user]);

  return (
    <nav className="navbar">
      <Link to="/" className="logo-link">
        <img src={logo} alt="Logo" className="logo-img" />
      </Link>
      <div className="nav-buttons">
        <Link to="/cars" className="nav-link">Авто</Link>
        <Link to="/booking" className="nav-link">Бронювання</Link>
        <Link to="/about" className="nav-link">Про нас</Link>

        {user ? (
          <>
            <span className="nav-link">
              Вітаємо{userName ? `, ${userName}!` : '!'}
            </span>
            <button
              onClick={() => {
                signOut(auth);
              }}
              className="nav-link"
            >
              Вийти
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Вхід</Link>
            <Link to="/register" className="nav-link">Реєстрація</Link>
          </>
        )}
      </div>
    </nav>
  );
}
