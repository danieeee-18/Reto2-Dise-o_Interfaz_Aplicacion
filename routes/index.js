var express = require('express');
var router = express.Router();

/* 1. GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Filmin Inicio' });
});

/* 2. GET login page. */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Iniciar Sesión' });
});

/* 3. GET contact page. */
router.get('/contacto', function(req, res, next) {
  res.render('contacto', { title: 'Contacto' });
});

module.exports = router;