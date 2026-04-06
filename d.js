function verificar() {
    let A = Number(document.getElementById("ladoA").value);
    let B = Number(document.getElementById("ladoB").value);
    let C = Number(document.getElementById("ladoC").value);
    let resposta = document.getElementById("resposta");
    let tipo;
    if (A < B + C && B < A + C && C < A + B) {

        if (A === B && B === C) {
            tipo = "Equilátero";
        } else if (A === B || A === C || B === C) {
            tipo = "Isósceles";
        } else {
            tipo = "Escaleno";
        }
        resposta.textContent = "Forma triângulo - Tipo: " + tipo;
    } else {
        resposta.textContent = "Não forma triângulo";
    }
}