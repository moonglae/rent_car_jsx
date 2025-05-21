//Home
import React from 'react';
import { Link } from 'react-router-dom';
export default function Home() {
  return (
    <main className="hero-section">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Оренда машин — швидко, зручно, ефективно</h1>
          <p>Оберіть свій електромобіль та насолоджуйтесь подорожжю вже сьогодні</p>
          <Link to="/cars" className="hero-btn">
            Переглянути автопарк
          </Link>
        </div>
      </div>
    </main>
  );
}
