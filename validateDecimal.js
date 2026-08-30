const APENAS_DIGITOS = /^\d+$/;

function validateDecimal(req, res, next) {
  const entrada = req.params.decimal;

  if (!APENAS_DIGITOS.test(entrada)) {
    return res.status(400).json({ error: "Número decimal inválido" });
  }

  req.decimal = Number(entrada);

  next();
}

module.exports = validateDecimal;