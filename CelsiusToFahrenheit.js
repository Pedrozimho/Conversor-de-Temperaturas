const prompt = require("prompt-sync")()
function CeltoFah(x){
    return (x*1.8)+32
}
let centigrados = prompt('Qual o valor em Celsius que será convertido para Fahrenheit? ')
console.log('O valor em Fahrenheit é igual a ', CeltoFah(centigrados))