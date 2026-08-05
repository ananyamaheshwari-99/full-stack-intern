const express = require("express");

const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Rahul", email: "rahul@gmail.com" },
  { id: 2, name: "Priya", email: "priya@gmail.com" },
  { id: 3, name: "Amit", email: "amit@gmail.com" }
];

// GET /
app.get("/", (req, res) => {
  res.send("API is running");
});

// GET /users
app.get("/users", (req, res) => {
  res.json(users);
});

// POST /users
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  res.json({
    name,
    email
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
