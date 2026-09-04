const express = require('express');
const db = require ('better-sqlite3')('database.db');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const rows = db.prepare(
    "CREATE TABLE IF NOT EXISTS library(id INTEGER PRIMARY KEY AUTOINCREMENT, gameName varchar(255), gameStatus varchar(255));" 
).run()

app.get('/library', (req, res) => {
  res.send(db.prepare("SELECT * FROM library").all());
})

app.post('/library', function (req, res) {
  db.prepare('INSERT INTO library (gameName, gameStatus) VALUES (?, ?)').run(req.body.gameName, req.body.gameStatus);
  res.send("Hello")
})

app.listen(3000, () => {
    console.log("Server fonctionne");
})


