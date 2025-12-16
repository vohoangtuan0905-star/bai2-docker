const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

// Kết nối database
const db = new sqlite3.Database("./database.db", (err) => {
    if (err) {
        console.log("Database error:", err.message);
    } else {
        console.log("Connected to SQLite database");
    }
});

// Tạo bảng (nếu chưa có)
db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT
    )
`);

// API test
app.get("/", (req, res) => {
    res.send("Hello Backend + SQLite");
});

// API thêm dữ liệu
app.get("/add", (req, res) => {
    db.run("INSERT INTO users (name) VALUES (?)", ["Tuấn"], () => {
        res.send("Insert success");
    });
});

// API lấy dữ liệu
app.get("/users", (req, res) => {
    db.all("SELECT * FROM users", [], (err, rows) => {
        res.json(rows);
    });
});

// Chạy server
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
