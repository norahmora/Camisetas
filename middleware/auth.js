/* Credenciales fijas del administrador */
const ADMIN_USUARIO = 'admin';
const ADMIN_CONTRASENA = '1234';

/* Comprueba usuario y contraseña del formulario de login.
   Si son correctos, continúa a la ruta; si no, vuelve a pintar el login con el error */
function comprobarLogin(req, res, next) {
  const usuario = req.body.usuario;
  const contrasena = req.body.contrasena;

  if (usuario === ADMIN_USUARIO && contrasena === ADMIN_CONTRASENA) {
    return next();
  }
  res.render('login', { error: 'Usuario o contraseña incorrectos' });
}

/* Protege rutas de administrador: si no hay sesión, manda al login */
function esAdmin(req, res, next) {
  if (req.session.usuario) {
    return next();
  }
  res.redirect('/login');
}

module.exports = { comprobarLogin, esAdmin };
