/*
1. este es Rf-03 login trabajador funcion validarCredenciales
*/
const modelo = require('../../modelo/trabajadores/LoginTrabajadorModelo');
    
class LoginTrabajadorControlador {
  // Validar correo y contraseña
  static async validarCredencial(req, res) {
    const { t1: email, t2: password } = req.body; // Renombramos t1 y t2 para mayor claridad

    if (!email || !password) {
      return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
    }

    try {
      const user = await modelo.validarCredenciales(email, password);
      
      if (!user) {
        return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
      }

      const { contrasena, ...usuarioSeguro } = user;

return res.status(200).json({
    mensaje: 'Inicio de sesión exitoso',
    usuario: usuarioSeguro
});
    } catch (err) {
      res.status(500).json({ error: `Hubo un error al validar las credenciales: ${err.message}` });
    }
  }
}

module.exports = LoginTrabajadorControlador;