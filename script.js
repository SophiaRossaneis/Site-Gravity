const links = document.querySelectorAll('.menu nav a');

links.forEach(link => {
    link.addEventListener('click', function() {

        links.forEach(item => {
            item.classList.remove('click');
        });

        this.classList.add('click');

    });
});

const trilhaEventos = document.querySelector(".trilha-eventos");
const grupoEventos = document.querySelector(".grupo-eventos");

if (trilhaEventos && grupoEventos) {
    const copiaEventos = grupoEventos.cloneNode(true);

    copiaEventos.setAttribute("aria-hidden", "true");

    trilhaEventos.appendChild(copiaEventos);
}

document.addEventListener("DOMContentLoaded", function () {

    const carrossel = document.querySelector(".carrossel-feedbacks");
    const trilha = document.querySelector(".trilha-feedbacks");

    if (!carrossel || !trilha) return;

    const cards = Array.from(trilha.children);

    cards.forEach(function (card) {

        const copia = card.cloneNode(true);

        copia.setAttribute("aria-hidden", "true");

        trilha.appendChild(copia);

    });

    let posicao = 0;
    let velocidade = 45;
    let pausado = false;
    let ultimoTempo = null;

    function animar(tempo) {

        if (ultimoTempo === null) {
            ultimoTempo = tempo;
        }

        const delta = Math.min((tempo - ultimoTempo) / 1000, 0.05);

        ultimoTempo = tempo;

        const larguraOriginal =
            trilha.children[cards.length].offsetLeft -
            trilha.children[0].offsetLeft;

        if (!pausado && larguraOriginal > 0) {

            posicao += velocidade * delta;

            posicao = posicao % larguraOriginal;

            trilha.style.transform =
                `translateX(-${posicao}px)`;

        }

        requestAnimationFrame(animar);

    }

    carrossel.addEventListener("mouseenter", function () {
        pausado = true;
    });

    carrossel.addEventListener("mouseleave", function () {
        pausado = false;
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        requestAnimationFrame(animar);

    } else {

        carrossel.style.overflowX = "auto";

    }

});

/* ===================================== */
/* LINKS ATIVOS DO FOOTER                */
/* ===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const linksFooter = document.querySelectorAll(
        ".links-rapidos a"
    );

    linksFooter.forEach(function (link) {

        link.addEventListener("click", function () {

            linksFooter.forEach(function (item) {

                item.classList.remove("link-ativo");

            });

            link.classList.add("link-ativo");

        });

    });

});

/* ===================================== */
/* PERFIL DO USUÁRIO NO MENU             */
/* ===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const botaoLogin = document.getElementById("botaoLoginMenu");

    const perfilMenu = document.getElementById("perfilMenu");

    if (!botaoLogin || !perfilMenu) return;

    const usuarioLogado =
        sessionStorage.getItem("usuarioLogado") === "true";

    botaoLogin.hidden = usuarioLogado;

    perfilMenu.hidden = !usuarioLogado;

    perfilMenu.addEventListener("click", function () {

        const sair = confirm("Deseja sair da sua conta?");

        if (sair) {

            sessionStorage.removeItem("usuarioLogado");

            window.location.reload();

        }

    });

});