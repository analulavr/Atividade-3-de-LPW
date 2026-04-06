function verificar(){
    let numero = Number(document.getElementById("numero").value);
    if(numero % 2 === 0 ){
        document.getElementById ("resposta").textContent= "é ímpar"
    } else{
        document.getElementById9("resposta").textContent= "é par"
    }
}