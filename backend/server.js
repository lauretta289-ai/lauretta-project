const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Trustfix Handyman backend is live 🚀");
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("Contact form received:", { name, email, message });

  res.json({
    success: true,
    message: "Message received",
    data: { name, email, message }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
