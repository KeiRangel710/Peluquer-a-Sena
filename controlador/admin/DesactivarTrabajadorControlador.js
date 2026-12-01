const modelo = require('../../modelo/admin/DesactivarTrabajadorModelo');
class DesactivarTrabajadorControlador {
static async modificarestado(req, res) {
 const { id } = req.params;
const errorCampos = DesactivarTrabajadorControlador.verCampos(id);
        if (errorCampos) {
            return res.status(400).json({ error: errorCampos });
        }
         try {
            await modelo.modificarEstado(id);
            return res.status(200).json({ mensaje: 'Trabajador desactivado con éxito' });
        } catch (err) {
            if (err.message.includes("No se encontró ningún trabajador")) {
                return res.status(404).json({ error: err.message });
              } else {
                return res.status(500).json({ error: 'Error inesperado: ' + err.message });
              }
        }
}
 static verCampos(id) {
        if (!id) {
            return 'no se reconoce la identificación del trabajador.';
        }
        return null; // no encontro campos vacios
    }//cerrar verCampos

}

module.exports = DesactivarTrabajadorControlador;