
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Pegar os valores dos campos
    let nome = document.getElementById("nome").value;
    let plano = document.getElementById("plano").value;
    let adicional = document.getElementById("adicional").value;

    let resultado = document.getElementById("resultado");

    // Verificar se todos os campos foram preenchidos
    if (nome == "" || plano == "" || adicional == "") {

        resultado.textContent = "Por favor, preencha todos os campos!";
        resultado.style.color = "red";

    } else {

        // Converter os valores para número
        let valorPlano = Number(plano);
        let valorAdicional = Number(adicional);

        // Calcular o valor total
        let total = valorPlano + valorAdicional;

        // Mostrar o resultado
        resultado.textContent =
            "Contratação realizada com sucesso! " +
            "Cliente: " + nome +
            " | Plano: R$ " + valorPlano.toFixed(2).replace(".", ",") +
            " | Adicional: R$ " + valorAdicional.toFixed(2).replace(".", ",") +
            " | Total mensal: R$ " + total.toFixed(2).replace(".", ",");

        resultado.style.color = "green";

    }

});

// Limpar o resultado quando clicar em limpar
formulario.addEventListener("reset", function() {

    document.getElementById("resultado").textContent = "";

});
