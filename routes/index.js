var express = require('express');
var router = express.Router();
const dataProvider = require('../data/dataProvider');

/* Middleware de seguridad */
const requiereLogin = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

/* 1. GET Home Page (PÚBLICA y DINÁMICA) */
router.get('/', function(req, res, next) {
  // Obtenemos TODAS las películas para mostrarlas en el escaparate
  const todasLasPeliculas = dataProvider.getAllPeliculas();
  res.render('index', { title: 'Filmin Inicio', peliculas: todasLasPeliculas });
});

/* 2. GET Login Page */
router.get('/login', function(req, res, next) {
  const error = req.session.error;
  req.session.error = null;
  res.render('login', { title: 'Iniciar Sesión', error: error });
});

/* 3. POST Login Logic */
router.post('/login', function(req, res, next) {
  const { username, password } = req.body;
  const usuario = dataProvider.validarUsuario(username, password);

  if (usuario) {
    req.session.user = usuario;
    res.redirect('/mis-peliculas');
  } else {
    req.session.error = "Credenciales incorrectas";
    res.redirect('/login');
  }
});

/* 4. GET Logout */
router.get('/logout', function(req, res) {
  req.session.destroy();
  res.redirect('/');
});

/* 5. GET Mis Películas (PRIVADA - Colección del usuario) */
router.get('/mis-peliculas', requiereLogin, function(req, res, next) {
  const copiasUsuario = dataProvider.getCopiasDeUsuario(req.session.user);
  res.render('coleccion', { title: 'Mi Colección', copias: copiasUsuario });
});

/* 6. GET Detalle Público (PÚBLICA - Click desde Home) */
router.get('/pelicula/:id', function(req, res, next) {
  const idPelicula = req.params.id;
  const pelicula = dataProvider.getPeliculaById(idPelicula);

  if (pelicula) {
    // Si el usuario está logueado, intentamos ver si tiene una copia
    let miCopia = null;
    if (req.session.user) {
      miCopia = req.session.user.copias.find(c => c.id_pelicula == idPelicula);
    }
    // Renderizamos el detalle pasando la película y la copia (si existe)
    res.render('detalle', { title: pelicula.titulo, pelicula: pelicula, copia: miCopia });
  } else {
    res.status(404).send('Película no encontrada');
  }
});

/* 7. GET Detalle Privado (Alias para mantener compatibilidad) */
router.get('/copia/:id', requiereLogin, function(req, res, next) {
    res.redirect('/pelicula/' + req.params.id);
});

/* 8. GET Contacto */
router.get('/contacto', function(req, res, next) {
  res.render('contacto', { title: 'Contacto' });
});

module.exports = router;