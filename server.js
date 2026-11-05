import express from "express";
import { calculateCarValue } from "./carvalue.js";
import { calculateQuote } from "./quote.js";

const app = express();

app.use(express.json());

app.post("/api/car-value", (req, res) => {
  try {
    const { model, year } = req.body ?? {};
    const carValue = calculateCarValue(model, year);
    res.json({ car_value: carValue });
  } catch (error) {
    res.status(400).json({ error: "there is an error" });
  }
});

app.post("/api/quote", (req, res) => {
  try {
    const data = JSON.parse(req.body);
    const quote = calculateQuote(data);
    res.json(quote);
  } catch (error) {
    res.status(400).json({ error: "there is an error" });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "there is an error" });
});

const PORT = process.env.PORT || 4000;
app
  .listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  })
  .on("error", (err) => {
    console.error(err);
  });
