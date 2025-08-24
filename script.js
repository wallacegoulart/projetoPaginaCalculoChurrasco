//Pensando na solução
//Carne - 400 gramas por pessoa - passou de 6 horas 650 gramas por pessoa
//Cerveja - 1200 ml por pessoa - passou de 6 horas 2000ml por pessoa 
//Refigerante - 1000 mil por pessoa - passou de 6 horas 1500ml por pessoa 

// criandça vale 0,5 

let inputAdultos = document.getElementById("adultos");
let inputCriancas = document.getElementById("criancas");
let inputDuracao = document.getElementById("duracao");

let resultado = document.getElementById("resultado");


function calcular(){
    console.log("Calculando....")

    let carnePP = inputDuracao.value >= 6 ?  650 : 400 ;
    let cervejaPP = inputDuracao.value >= 6 ? 1200 : 2000 ;
    let refrigerantePP = inputDuracao.value >= 6 ?  1000 : 1500 ;

    let qtdTotalCarne = (carnePP * inputAdultos.value) + (carnePP/2 * inputCriancas.value) ;
    let qtdTotalCerveja = (cervejaPP * inputAdultos.value) + (cervejaPP/2 * inputCriancas.value) ;
    let qtdTotalRefrigerante = (refrigerantePP * inputAdultos.value) + (refrigerantePP/2 * inputCriancas.value);

    resultado.innerHTML = `
    <p>${qtdTotalCarne/1000} kg de carne</p>
    <p>${Math.ceil((qtdTotalCerveja/360))} latinhas de cerveja</p>
    <p>${Math.ceil(qtdTotalRefrigerante/2000)} garrafas de bebida(2L)</p>
    `;
    

}