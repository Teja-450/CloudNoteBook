const connectToMongo = require("./db");
const express = require("express");
const app = express();



// Connect to MongoDB
connectToMongo();

// Middleware ----- to deal wiht the req body
app.use(express.json());

const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello teja!");
});

//Avaliable END points to hit or the APIs 
app.use("/api/auth", require("./routes/auth.js"));

app.use("/api/notes", require("./routes/notes.js"));

app.listen(port, () => {
  console.log("Server running on port 3000");
  //open('http://localhost:3000');
});
