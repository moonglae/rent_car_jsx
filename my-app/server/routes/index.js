const express = require("express");
const router = express.Router();

// Test route
router.get("/", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// Додаткові API-ендпоінти можеш сюди додати
// router.post("/some-action", (req, res) => { ... });

module.exports = router;
