var express = require('express');
var router = express.Router();
var createError = require('http-errors');
const productos = require('../Data/jsonStoreSyncCamisetas');
const auth = require('../middleware/auth');

/* GET / — página principal con las camisetas en oferta */
router.get('/', function(req, res, next) {
  const lista = productos.getAll().filter(function(producto) {
    return producto.oferta;
  });
  res.render('index', { productos: lista });
});

/* GET /estilo/:estilo — camisetas de un estilo concreto y sus colores (para el filtro) */
router.get('/estilo/:estilo', function(req, res, next) {
  const estilo = req.params.estilo;
  if (!productos.getDistinct('estilo').has(estilo)) {
    return next(createError(404, 'El estilo "' + estilo + '" no existe'));
  }
  const lista = productos.getByEstilo(estilo);
  const colores = new Set(lista.map(function(producto) {
    return producto.color;
  }));
  res.render('estilo', { productos: lista, estilo: estilo, colores: colores });
});

/* GET /producto/:id — ficha de una camiseta */
router.get('/producto/:id', function(req, res, next) {
  const producto = productos.getById(req.params.id);
  if (!producto) {
    return next(createError(404, 'La camiseta no existe'));
  }
  res.render('ficha', { producto: producto });
});

/* POST /producto/:id/eliminar — borra una camiseta (solo admin con sesión) */
router.post('/producto/:id/eliminar', auth.esAdmin, function(req, res, next) {
  const borrado = productos.remove(req.params.id);
  if (!borrado) {
    return next(createError(404, 'La camiseta no existe'));
  }
  res.redirect('/');
});

/* GET /info — página Sobre nosotros */
router.get('/info', function(req, res, next) {
  res.render('info');
});

/* GET /login — formulario de acceso del administrador */
router.get('/login', function(req, res, next) {
  res.render('login', { error: null });
});

/* POST /login — si auth da por buenas las credenciales, guarda el usuario en la sesión */
router.post('/login', auth.comprobarLogin, function(req, res, next) {
  req.session.usuario = req.body.usuario;
  res.redirect('/');
});

/* POST /logout — borra la sesión del administrador y vuelve a inicio */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});

module.exports = router;
