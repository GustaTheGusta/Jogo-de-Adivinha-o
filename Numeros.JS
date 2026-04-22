let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasmax = 10;
let tentativasRestantes = tentativasmax;


function chutar() {
    let palpite = parseInt(document.getElementById("palpite").value);
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        alert("Atenção! Coloque um número válido, por favor");
        return;
    }
    if (palpite === numeroSecreto) {
        alert("Parabéns! Você acertou o número secreto!");

    }
    else if (palpite < numeroSecreto) {
        alert("O número secreto é maior do que " + palpite);
    }
    else if (palpite > numeroSecreto) {
        alert("O número secreto é menor do que " + palpite);
    }


    if (palpite !== numeroSecreto) {
        tentativasRestantes--;
        document.getElementById("tentativas").innerText = "Tentativas restantes: " + tentativasRestantes;
    }

    if (tentativasRestantes <= 0) {

        alert("Game Over! O número secreto era " + numeroSecreto);
    }
}