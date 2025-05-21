// Якщо ти вже підключав firebase у React,
// то цей файл може бути використаний для серверних цілей (авторизація, БД)
const admin = require("firebase-admin");

const serviceAccount = require("./path/to/serviceAccountKey.json"); // ⚠️ Додай .gitignore сюди

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://your-project.firebaseio.com"
});

module.exports = admin;
