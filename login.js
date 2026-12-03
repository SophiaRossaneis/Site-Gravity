document.addEventListener("DOMContentLoaded", function () {

    /* LOGIN E REDIRECIONAMENTO */

    const formulario = document.getElementById("formLogin");

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        sessionStorage.setItem("usuarioLogado", "true");

        window.location.href = "./index.html";

    });


    /* MOSTRAR E ESCONDER SENHA */

    const senha = document.getElementById("senha");
    const mostrarSenha = document.getElementById("mostrarSenha");

    mostrarSenha.addEventListener("click", function () {

        const visivel = senha.type === "password";

        senha.type = visivel ? "text" : "password";

        mostrarSenha.setAttribute(
            "aria-pressed", String(visivel)
        );

        mostrarSenha.setAttribute(
            "aria-label",
            visivel ? "Ocultar senha" : "Mostrar senha"
        );

    });


    /* BOTÕES SOCIAIS */

    const mensagem = document.getElementById("mensagemLogin");

    document.querySelectorAll(".botao-social").forEach(function (botao) {

        botao.addEventListener("click", function () {

            mensagem.textContent =
                "Autenticação social ainda não conectada.";

        });

    });

});