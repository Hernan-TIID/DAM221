import { obtenerDB } from "../database/database";

export const crearUsuario = async(nombre, edad)=>
{
    const bd = await obtenerDB();
    const resultado = await bd.runAsync(
        'INSERT INTO usuarios (nombre,edad) VALUES (?,?)',[nombre,edad]
    );
    return resultado.lastInsertRowId;
};

export const obtenerUsuarios = async()=>
{
    const bd = await obtenerDB();
    const usuarios = await bd.getAllAsync('SELECT * FROM usuarios');
    return usuarios;
};

export const actualizarUsuario = async(id,nombre,edad)=>
{
    const bd = await obtenerDB();
    const resultado = await bd.runAsync('UPDATE usuarios SET nombre = ?, edad=? WHERE id=? ',[nombre,edad,id]);
    return resultado.changes
};

export const eliminarUsuario = async(id)=>
{
    const bd = await obtenerDB();
    const eliminar = await bd.runAsync('DELETE FROM usuarios WHERE id = ?',[id]);
    return eliminar.changes;
};