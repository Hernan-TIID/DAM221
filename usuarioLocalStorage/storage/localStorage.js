export function guardarDatos(clave,valor) {
    localStorage.setItem(clave, valor);
}

export function consultarDatos(clave){
    localStorage.getItem(clave);
    return clave;
}

export function eliminarDatos(clave){
    localStorage.removeItem(clave);
}