const express = require("express");
const router = express.Router();
const db = require("../firebase");

// Отримати всі бронювання
router.get("/bookings", async (req, res) => {
  try {
    const snapshot = await db.collection("bookings").get();
    const bookings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Error getting bookings", details: error.message });
  }
});

// Створити нове бронювання
router.post("/bookings", async (req, res) => {
  try {
    const { carId, userId, dateFrom, dateTo } = req.body;

    // Перевірка доступності машини
    const carRef = db.collection("cars").doc(carId);
    const carDoc = await carRef.get();

    if (!carDoc.exists) {
      return res.status(404).json({ message: "Машина не знайдена" });
    }

    const car = carDoc.data();
    if (car.availableUnits <= 0) {
      return res.status(400).json({ message: "Автомобіль недоступний для оренди" });
    }

    // Зменшення кількості доступних одиниць
    await carRef.update({
      availableUnits: car.availableUnits - 1
    });

    // Створення бронювання
    const bookingData = {
      carId,
      userId,
      dateFrom,
      dateTo,
      createdAt: new Date().toISOString()
    };

    const newBookingRef = await db.collection("bookings").add(bookingData);
    res.status(201).json({ id: newBookingRef.id, ...bookingData });

  } catch (error) {
    res.status(500).json({ error: "Error creating booking", details: error.message });
  }
});

module.exports = router;
