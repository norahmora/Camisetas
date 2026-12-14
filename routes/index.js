var express = require('express');
var router = express.Router();
var createError = require('http-errors');
const productos = require('../Data/jsonStoreSyncCamisetas');

/* GET / — página principal con las camisetas en oferta */
router.get('/', function(req, res, next) {
  const lista = productos.getAll().filter(function(producto) {
    return producto.oferta;
  });
  res.render('index', { productos: lista });
});

/* GET /estilo/:estilo — camisetas de un estilo concreto */
router.get('/estilo/:estilo', function(req, res, next) {
  const estilo = req.params.estilo;
  if (!productos.getDistinct('estilo').has(estilo)) {
    return next(createError(404, 'El estilo "' + estilo + '" no existe'));
  }
  const lista = productos.getByEstilo(estilo);
  res.render('estilo', { productos: lista, estilo: estilo });
});

module.exports = router;
