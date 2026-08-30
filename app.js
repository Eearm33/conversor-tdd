const express = require("express");
const validateDecimal = require("./validateDecimal");

const app = express();

function converterParaBinario(decimal) {
  return decimal.toString(2);
}

app.get("/to-binary/:decimal", validateDecimal, (req, res) => {
  return res.status(200).json({
    decimal: req.decimal,
    binary: converterParaBinario(req.decimal),
  });
});

module.exports = app;