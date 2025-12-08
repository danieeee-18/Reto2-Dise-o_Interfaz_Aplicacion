const fs = require('fs');
const path = require('path');

// Rutas a los archivos
const peliculasPath = path.join(__dirname, 'peliculas.json');
const usuariosPath = path.join(__dirname, 'usuarios.json');

// Funciones de lectura (similares a las de Francisco pero adaptadas)
function getAllPeliculas() {
    const data = fs.readFileSync(peliculasPath, 'utf8');
    return JSON.parse(data);
}

function getAllUsuarios() {
    const data = fs.readFileSync(usuariosPath, 'utf8');
    return JSON.parse(data);
}

// Buscar película por ID
function getPeliculaById(id) {
    const peliculas = getAllPeliculas();
    return peliculas.find((p) => p.id == id);
}

// Validar usuario (Login)
function validarUsuario(username, password) {
    const usuarios = getAllUsuarios();
    return usuarios.find((u) => u.username === username && u.password === password);
}

// Obtener copias de un usuario enriquecidas con datos de la película
function getCopiasDeUsuario(usuario) {
    const todasLasPeliculas = getAllPeliculas();
    // Mapeamos las copias del usuario para añadirle el título e imagen de la película correspondiente
    return usuario.copias.map(copia => {
        const pelicula = todasLasPeliculas.find(p => p.id == copia.id_pelicula);
        return {
            ...copia,
            titulo: pelicula ? pelicula.titulo : 'Desconocido',
            imagen: pelicula ? pelicula.imagen : ''
        };
    });
}

module.exports = {
    getAllPeliculas,
    getPeliculaById,
    validarUsuario,
    getCopiasDeUsuario
};