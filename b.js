function verificar(){
    let permitida = Number(document.getElementById ("permitida").value);
    let condutor = Number(document.getElementById("condutor").value);
    let = permitida * 1.2;
    if(condutor<=permitida){
        document.getElementById("resposta").textContent="Sem Multa"
    } else if (condutor <= limite){
        document.getElementById("resposta").textContent="Multa grave";
    }
}