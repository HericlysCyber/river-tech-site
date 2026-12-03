/* =====================================================
   CONFIGURAÇÕES (mude aqui)
===================================================== */

// Número do WhatsApp que recebe os pedidos (com 55 + DDD)
const NUMERO_WHATSAPP = "5582981833162";

// Endereço da Central de Sistemas (área do cliente).
// Enquanto estiver vazio, o botão "Área do cliente" fica escondido.
// Exemplo: "https://seusite.com/central"
const URL_CENTRAL = "";


/* =====================================================
   BOTÃO "ÁREA DO CLIENTE"
===================================================== */

const linkCentral = document.getElementById("linkCentral");

if (linkCentral && URL_CENTRAL) {
    linkCentral.href = URL_CENTRAL;
    linkCentral.hidden = false;
}


/* =====================================================
   MENU NO CELULAR
===================================================== */

const botaoMenu = document.getElementById("botaoMenu");
const linksMenu = document.getElementById("linksMenu");

function fecharMenu() {
    linksMenu.classList.remove("ativo");
    botaoMenu.setAttribute("aria-expanded", "false");
}

if (botaoMenu && linksMenu) {

    botaoMenu.addEventListener("click", function () {
        const aberto = linksMenu.classList.toggle("ativo");
        botaoMenu.setAttribute("aria-expanded", aberto);
    });

    // fecha o menu ao escolher um link
    linksMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", fecharMenu);
    });
}


/* =====================================================
   ABAS DAS VITRINES (Por dentro e ERP)
===================================================== */

document.querySelectorAll("[data-vitrine]").forEach(function (vitrine) {

    const abas = vitrine.querySelectorAll(".aba");
    const paineis = vitrine.querySelectorAll(".painel");

    abas.forEach(function (aba) {

        aba.addEventListener("click", function () {

            abas.forEach(function (outra) {
                outra.classList.remove("ativa");
                outra.setAttribute("aria-selected", "false");
            });

            paineis.forEach(function (painel) {
                painel.classList.remove("ativo");
            });

            aba.classList.add("ativa");
            aba.setAttribute("aria-selected", "true");

            const alvo = document.getElementById(aba.dataset.alvo);

            if (alvo) {
                alvo.classList.add("ativo");
            }
        });
    });
});


/* =====================================================
   AMPLIAR IMAGENS
===================================================== */

const janelaAmpliada = document.getElementById("ampliada");

if (janelaAmpliada) {

    const imagemAmpliada = janelaAmpliada.querySelector("img");

    document.querySelectorAll(".janela-ampliar img").forEach(function (imagem) {

        imagem.addEventListener("click", function () {
            imagemAmpliada.src = imagem.src;
            imagemAmpliada.alt = imagem.alt;
            janelaAmpliada.showModal();
        });
    });

    // fecha no botão ou clicando fora da imagem
    janelaAmpliada.addEventListener("click", function (evento) {
        if (evento.target === janelaAmpliada ||
            evento.target.classList.contains("ampliada-fechar")) {
            janelaAmpliada.close();
        }
    });
}


/* =====================================================
   ESCOLHER UM SISTEMA E IR PARA O CONTATO
===================================================== */

function selecionarSistema(nomeDoSistema) {

    const campoSistema = document.getElementById("sistema");
    const campoNome = document.getElementById("nome");

    campoSistema.value = nomeDoSistema;

    document.getElementById("contato").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(function () {
        campoNome.focus({ preventScroll: true });
    }, 700);
}


/* =====================================================
   FORMULÁRIO → WHATSAPP
===================================================== */

const formulario = document.getElementById("formularioOrcamento");

if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const empresa = document.getElementById("empresa").value.trim();
        const sistema = document.getElementById("sistema").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        let texto = "*NOVO CONTATO PELO SITE DA RIVER TECH*\n\n";

        texto += "*Nome:* " + nome + "\n";
        texto += "*Telefone:* " + telefone + "\n";

        if (empresa) {
            texto += "*Empresa:* " + empresa + "\n";
        }

        texto += "*Sistema de interesse:* " + sistema + "\n";

        if (mensagem) {
            texto += "\n*O que quer resolver:*\n" + mensagem + "\n";
        }

        const link = "https://wa.me/" + NUMERO_WHATSAPP +
            "?text=" + encodeURIComponent(texto);

        window.open(link, "_blank");
    });
}
