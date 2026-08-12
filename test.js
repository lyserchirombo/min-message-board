const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Working on port 8080!");
});

app.listen(8080, () => {
  console.log("Server running on http://localhost:8080");
});