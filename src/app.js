const express = require("express");
const notesRoutes = require("./routes/notesRoutes");

const app = express();

// middleware to parse JSON
app.use(express.json());

// routes
app.use("/", notesRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
