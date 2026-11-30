import * as SQLite from 'expo-sqlite'

let DB= null;
export const obtenerDB = async()=>
{
    if (!DB)
    {
        DB = await SQLite.openDatabaseAsync('usuarios1.db')
    }
    return DB;

}

export const inicializarDB = async ()=>
{
    try
    {
        const bd = await obtenerDB();

        await bd.execAsync(`
            PRAGMA journal_mode=WAL;
            CREATE TABLE IF NOT EXISTS usuarios
            (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, edad INTEGER NOT NULL);
            `);

            console.log('Base de datos SQL inicializada correctamente')
    }
    catch(error)
    {
        console.error('Error al inicializar la base de datos',error);
        throw error;
    }    
};