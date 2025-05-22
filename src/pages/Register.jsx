import { useState } from 'react';
import { auth, db } from '../firebase-config';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();  

    if (password.length < 6) {
      alert('Пароль повинен містити щонайменше 6 символів.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // ✅ Оновлюємо ім’я в Firebase Auth
      await updateProfile(userCredential.user, {
        displayName: name,
      });

      // ✅ Зберігаємо в Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), {
        name: name,
        email: email,
      });

      navigate('/');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleRegister} className="form-box">
        <h2>Реєстрація</h2>
        <input
          type="text"
          placeholder="Ім’я"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Зареєструватись</button>
      </form>
    </div>
  );
}
