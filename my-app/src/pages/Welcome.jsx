import { Link } from 'react-router-dom';

export default function Welcome() {
  return (
    <div className="welcome-container">
      <h1 className="welcome-title">
        Ласкаво просимо до <span className="highlight">RentCar</span>
      </h1>
      <div className="button-group">
        <Link to="/login">
          <button className="welcome-button">Увійти</button>
        </Link>
        <Link to="/register">
          <button className="welcome-button outline">Реєстрація</button>
        </Link>
      </div>
    </div>
  );
}
