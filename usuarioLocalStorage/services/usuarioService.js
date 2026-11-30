import{guadarDatos,consultarDatos,eliminarDatos} from '../storage/localStorage';

const claveUsuarios = 'usuarios';
const claveId = 'ultimoId';

function generarId() {

    const ultimoId = Number(consultarDatos(claveId)) || 0;

    const nuevoId = ultimoId + 1;

    guardarDatos(claveId, nuevoId.toString());

    return nuevoId;
}
export function consultarUsuarios() {

    const datos = consultarDatos(claveUsuarios);

    if (datos === null) {
        return [];
    }

    const ids = JSON.parse(datos);
    const usuarios = [];

    for (let i = 0; i < ids.length; i++) {

        const usuario = consultarUsuario(ids[i]);

        if (usuario !== null) {
            usuarios.push(usuario);
        }

    }

    return usuarios;
}
export function consultarUsuario(id) {

    const datos = consultarDatos('usuario_' + id);

    if (datos === null) {
        return null;
    }

    return JSON.parse(datos);
}

// REGISTRAR USUARIO
export function registrarUsuario(nombre, edad) {

    const id = generarId();

    const usuario = {
        id: id,
        nombre: nombre,
        edad: edad
    };

    // Guardar los datos del usuario
    guardarDatos(
        'usuario_' + id,
        JSON.stringify(usuario)
    );

    // Recuperar la lista de IDs
    const datos = consultarDatos(claveUsuarios);

    let ids = [];

    if (datos !== null) {
        ids = JSON.parse(datos);
    }

    // Agregar el nuevo ID
    ids.push(id);

    // Guardar la lista actualizada
    guardarDatos(
        claveUsuarios,
        JSON.stringify(ids)
    );

    return usuario;
}

// ACTUALIZAR USUARIO
export function actualizarUsuario(id, nombre, edad) {

    const usuario = consultarUsuario(id);

    if (usuario === null) {
        return false;
    }

    usuario.nombre = nombre;
    usuario.edad = edad;

    guardarDatos(
        'usuario_' + id,
        JSON.stringify(usuario)
    );

    return true;
}

// ELIMINAR USUARIO
export function eliminarUsuario(id) {

    const usuario = consultarUsuario(id);

    if (usuario === null) {
        return false;
    }

    // Eliminar los datos del usuario
    eliminarDatos('usuario_' + id);

    // Recuperar los IDs registrados
    const datos = consultarDatos(claveUsuarios);
    const ids = JSON.parse(datos);

    // Quitar el ID del usuario eliminado
    const nuevosIds = ids.filter(
        usuarioId => Number(usuarioId) !== Number(id)
    );

    // Guardar la lista actualizada
    if (nuevosIds.length === 0) {
        eliminarDatos(claveUsuarios);
    } else {
        guardarDatos(
            claveUsuarios,
            JSON.stringify(nuevosIds)
        );
    }

    return true;
}