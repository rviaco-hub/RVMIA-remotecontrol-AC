const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let currentCommand = "NONE";

// Página principal
app.get("/", (req, res) => {
  res.send("RVMIA API ONLINE");
});

// Obtener comando
app.get("/command", (req, res) => {
  res.json({
    command: currentCommand
  });
});

// Enviar comando ON
app.get("/on", (req, res) => {
  currentCommand = "ON";

  res.json({
    success: true,
    command: "ON"
  });
});

// Enviar comando OFF
app.get("/off", (req, res) => {
  currentCommand = "OFF";

  res.json({
    success: true,
    command: "OFF"
  });
});

// Limpiar comando
app.get("/clear", (req, res) => {
  currentCommand = "NONE";

  res.json({
    success: true
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("RVMIA API RUNNING");
});