const express = require("express");
const cors = require("cors");
const db = require("./db"); 

const app = express();
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  const search = req.query.name ? `%${req.query.name}%` : "%";
  const query = "SELECT * FROM staff WHERE name LIKE ?";

  db.query(query, [search], (err, results) => {
    if (err) {
      console.error("Error fetching data:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server is running");
});
