import {Stack} from 'expo-router';
import { useEffect } from 'react';
import { inicializarDB } from '../database/database';

export default function RootLayout(){

    useEffect(() => 
    {
        const prepararBD = async () => 
        {
            await inicializarDB();
        };
        prepararBD();
    }, []);

    return(
        <Stack>
            <Stack.Screen name="(tabs)" options={{headerShown: false}}/>

            <Stack.Screen name="detalle" options={{title:"Detalles del usuario"}} />

            <Stack.Screen name="actualiza" options={{title:"Actualizar usuario"}} />

        </Stack>
    )
}