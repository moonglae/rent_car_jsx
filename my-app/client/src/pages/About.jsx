//About
import React from 'react';

export default function About() {
  return (
    <main className="main-full">
      <h1>Про компанію</h1>
      <p>Ми надаємо найкращі автомобілі для оренди по всій країні.</p>

      <h2>Контакти</h2>
      <p>Email: contact@teslarent.ua</p>
      <p>Телефон: +380 44 123 45 67</p>

      <h2>Ми на мапі</h2>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18..."
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        title="Map"
      ></iframe>
    </main>
  );
}
