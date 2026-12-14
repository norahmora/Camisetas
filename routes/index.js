var express = require('express');
var router = express.Router();
const productos = require('../Data/jsonStoreSyncCamisetas.js_');

/* GET / — página principal con todas las camisetas */
router.get('/', function(req, res, next) {
  const lista = productos.getAll();
  res.render('index', { productos: lista });
});

module.exports = router;
