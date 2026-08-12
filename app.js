const express = require("express");





p
const path = require("node:path");

const app = express();

// EJS setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Messages data
const messages = [
  { 
    id: 1, 
    user: "Amando", 
    text: "Hello World!",
    added: new Date().toLocaleString()
  },
  { 
    id: 2, 
    user: "Charles", 
    text: "This is a mini message board!",
    added: new Date().toLocaleString()
  },
];

// --- ROUTES ---

// Homepage
app.get("/", (req, res) => {
  res.render("index", { 
    title: "Mini Message Board",
    messages: messages 
  });
});

// About page
app.get("/about", (req, res) => {
  res.render("about", { 
    title: "About" 
  });
});

// New message form
app.get("/new", (req, res) => {
  res.render("form", { 
    title: "New Message" 
  });
});

// Handle new message submission
app.post("/new", (req, res) => {
  const { user, text } = req.body;
  messages.push({ 
    id: messages.length + 1, 
    user: user, 
    text: text,
    added: new Date().toLocaleString()
  });
  res.redirect("/");
});

// DELETE ROUTE
app.post("/delete/:id", (req, res) => {
  const { id } = req.params;
  const index = messages.findIndex(msg => msg.id === Number(id));
  if (index !== -1) {
    messages.splice(index, 1);
  }
  res.redirect("/");
});

// EDIT ROUTES
app.get("/edit/:id", (req, res) => {
  const { id } = req.params;
  const message = messages.find(msg => msg.id === Number(id));
  res.render("edit", { 
    title: "Edit Message",
    message: message 
  });
});

app.post("/edit/:id", (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  const message = messages.find(msg => msg.id === Number(id));
  if (message) {
    message.text = text;
  }
  res.redirect("/");
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong!");
});

// Start server
const PORT = 8080;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});








