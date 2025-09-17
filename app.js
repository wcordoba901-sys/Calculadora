const botonNumeros = document.getElementsByName('data-number');
const botonOpera = document.getElementsByName('data-opera');
const botonIgual = document.getElementsByName('data-igual')[0];
const botonDelete = document.getElementsByName('data-delete')[0];

let result = document.getElementById('result');
let opeActual = '';
let opeAnterior = '';
let operacion = undefined

botonNumeros.forEach(function(boton){
    boton.addEventListener('click', function(){
        agregarNumero(boton.innerText);
    });
});

botonOpera.forEach(function(boton){
    boton.addEventListener('click', function(){
        selectOperacion(boton.innerText);
    });
});

botonIgual.addEventListener('click', function(){
    calcular();
    actualizarDisplay();
});

botonDelete.addEventListener('click', function(){
    clear();
    actualizarDisplay();
});

function agregarNumero(num){
    opeActual = opeActual.toString() + num.toString();
    actualizarDisplay()
}

function actualizarDisplay(){
    result.value = opeActual;
    
}
function selectOperacion(op){
    if(opeActual === "") return
    if(opeAnterior !== ""){
        calcular();
    }
    operacion = op,toString();
    opeAnterior = opeActual;
    opeActual = '';

}

function calcular(){
    let calcular;
    const anterior = parseFloat (opeAnterior);
    const actual = parseFloat (opeActual);
    if(isNaN(anterior) || isNaN (actual) ) return ;
    switch(operacion){
        case "+":
            calculo  = anterior + actual;
            break;
       case "-":
            calculo  = anterior - actual;
            break;  
            case "x":
            calculo  = anterior * actual;
            break;  
            case "/":
            calculo  = anterior / actual;
            break;  
            case "%":
            calculo = anterior % actual;
            break
            case "**":
            calculo = anterior ** actual;
            break 
            case "^":
            calculo = anterior ^ actual;
            break 
        default:
            return;    
    }
    opeActual = calculo;
    operacion = undefined;
    opeAnterior = '';
}
function  clear() {
    opeActual = '';
    opeAnterior = '';
    opeAnterior = undefined;
} 

clear();



/*let num = parseInt(prompt("digite un numero"))

for(let i=1; i<=10; i++){
    console.log(num+ " x " +i+" = "+num*i);
    
}

let j=1;

while( i<=10){
    console.log(i)
    i++;
}

let i=1;
do{
    console.log(i);
    i++;

++)];
    
}while{i<=10)*/

/*
let sum1 = 0;
for (let i = 1; i <= 10; i++) {
     sum1 = sum1 += i;
}
console.log("la suma del 1 al 10 es :"+sum1)*/

//diseña un algoritmo qye imprima los numeros pares del 1 al 20.

/*for (let i = 0; i <= 20; i++) {
    if (i% 2 == 0) {
      console.log("losnumeros pare son "+i)  
    }   
}

let num = prompt("digite un numero ");

let factoriales = 1
for (let i = 0; i<=num; i++) {
    factoriales *= i;
    
}
console.log("el factorial de "+num+"es:"+factoriales )
*/