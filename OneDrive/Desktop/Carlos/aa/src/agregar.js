const { error } = require('console')
const fs = require('fs')

const textoNuevo = '\n  *Agregar un personaje:* \n Thorn \n Loki \n Spiderman \n Venom \n';

fs.appendFile("personajes.txt", textoNuevo, "utf-8", (error)=>{
    if(error){
        return console.error("ocurrio un error al escribir en elarchivo" + error);
    }
    console.log("El archivo se encuentra actualizado.")
})