
// =====================================
// RECURSOS DE ACESSIBILIDADE
// =====================================

let tamanhoFonte = 16;

const corpo = document.body;

const aumentarFonte = document.getElementById("aumentarFonte");
const diminuirFonte = document.getElementById("diminuirFonte");
const contraste = document.getElementById("contraste");
const foco = document.getElementById("foco");
const resetar = document.getElementById("resetar");

// =====================================
// 1. AUMENTAR A FONTE
// =====================================

aumentarFonte.addEventListener("click", function () {

    if (tamanhoFonte < 24) {
        tamanhoFonte += 2;
        corpo.style.fontSize = tamanhoFonte + "px";
    }

});

// =====================================
// 2. DIMINUIR A FONTE
// =====================================

diminuirFonte.addEventListener("click", function () {

    if (tamanhoFonte > 12) {
        tamanhoFonte -= 2;
        corpo.style.fontSize = tamanhoFonte + "px";
    }

});

// =====================================
// 3. ATIVAR ALTO CONTRASTE
// =====================================

contraste.addEventListener("click", function () {

    corpo.classList.toggle("alto-contraste");

    const ativado = corpo.classList.contains("alto-contraste");

    contraste.setAttribute("aria-pressed", ativado);

});

// =====================================
// 4. DESTAQUE DE NAVEGAÇÃO
// =====================================

foco.addEventListener("click", function () {

    corpo.classList.toggle("destacar-foco");

    const ativado = corpo.classList.contains("destacar-foco");

    foco.setAttribute("aria-pressed", ativado);

});

// 
// RESTAURAR CONFIGURAÇÕES
// 

resetar.addEventListener("click", function () {

    tamanhoFonte = 16;

    corpo.style.fontSize = "16px";

    corpo.classList.remove("alto-contraste");
    corpo.classList.remove("destacar-foco");

    contraste.setAttribute("aria-pressed", "false");
    foco.setAttribute("aria-pressed", "false");

});


// Destacar a opção do menu conforme a seção visualizada

const secoes = document.querySelectorAll("main section[id]");
const linksMenu = document.querySelectorAll(".cabecalho nav a");

window.addEventListener("scroll", function () {
    let secaoAtual = "";

    secoes.forEach(function (secao) {
        const posicao = secao.offsetTop - 150;

        if (window.scrollY >= posicao) {
            secaoAtual = secao.id;
        }
    });

    linksMenu.forEach(function (link) {
        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + secaoAtual) {
            link.classList.add("ativo");
        }
    });
});


