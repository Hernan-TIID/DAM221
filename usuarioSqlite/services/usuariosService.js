import { crearUsuario, obtenerUsuarios, actualizarUsuario, eliminarUsuario } from "../repositories/usuariosRepository";

const validarDatos=(nombre, edad) =>
{
    if (!nombre || nombre.trim() ==='')
    {
        throw new Error('El nombre esta vacio o no es valido');
    }
    const edadValida   = parseInt(edad,10);
    
    if (isNaN(edadValida) || edadValida <= 0)
    {
        throw new  Error ('La edad debe ser un numero valido mayor a 0');
    }

    return {
        nombreValido: nombre.trim(),
        edadValida: edadValida,
    };
        
};

export const registrarUsuario = async (nombre, edad) =>
{
    const {nombreValido,edadValida} = validarDatos(nombre,edad);
    return await crearUsuario(nombreValido,edadValida);
};

export const listaUsuarios = async()=>
{
    return await obtenerUsuarios()
}

export const editarUsuario = async(id,nombre,edad)=>
{
    if(!id)
    {
        throw new Error('ID no encontrado');
    }
    const {nombreValido,edadValida}=validarDatos(nombre,edad);
    return await actualizarUsuario(id,nombreValido,edadValida);
}

export const borrarUsuario=async(id)=>
{
    if(!id)
    {
        throw new Error('ID no encontrado');
    }
    return await eliminarUsuario(id);
 
}