//crear la varible
const argumentos = process.argv;

const args = argumentos.slice(2)

console.log(argumentos);
console.log(args);

let min = 1;
let max = 100;

if (args.length === 2) {
    const minParse = parseInt(args[0]);
    const maxParse = parseInt(args[1]);

    if (!isNaN(minParse) && !isNaN(maxParse) && minParse < maxParse) {
        min = minParse;
        max = maxParse;
    } else {
        console.log("rango invalido")
    }
}

const aleatorio = Math.floor(Math.random()*((max-min+1)+min));
console.log(`El numero aleatorio elegido dentro de las variables ${min} y ${max}, da como resultado el numero: ${aleatorio}`);
