function verificar(){     
    let valor = Number(document.getElementById("valor").value);     
    let tempo, troco;       

    if(valor < 1){         
        document.getElementById("resposta").textContent = "valor insuficiente";      
    } else {         
        if(valor >= 3){
            tempo = 120;
            troco = valor - 3;
        } else if(valor >= 1.75){
            tempo = 60;
            troco = valor - 1.75;
        } else {
            tempo = 30;
            troco = valor - 1;
        }

        document.getElementById("tempo").textContent = "tempo " + tempo + " minutos";
        document.getElementById("troco").textContent = "troco R$ " + troco.toFixed(2);
      
    }
}
