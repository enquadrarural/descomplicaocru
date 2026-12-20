/* ==========================================
   MENU LATERAL - DESCOMPLICA O CRU
========================================== */

const CHAVE_MENU = "menuRecolhido";

/* ==========================================
   CONSULTAR PREFERÊNCIA
========================================== */

function menuEstaRecolhido() {

    try {

        return localStorage.getItem(
            CHAVE_MENU
        ) === "true";

    } catch (erro) {

        console.warn(
            "Não foi possível consultar o estado do menu.",
            erro
        );

        return false;

    }

}

/* ==========================================
   SALVAR PREFERÊNCIA
========================================== */

function salvarEstadoMenu(recolhido) {

    try {

        localStorage.setItem(
            CHAVE_MENU,
            String(recolhido)
        );

    } catch (erro) {

        console.warn(
            "Não foi possível salvar o estado do menu.",
            erro
        );

    }

}

/* ==========================================
   APLICAR ESTADO SALVO
========================================== */

function restaurarMenu() {

    const sidebar =
        document.querySelector(".sidebar");

    if (!sidebar) {
        return;
    }

    const recolhido =
        menuEstaRecolhido();

    sidebar.classList.toggle(
        "collapsed",
        recolhido
    );

    document.documentElement.classList.remove(
        "menu-inicial-recolhido"
    );

    document.documentElement.classList.add(
        "pagina-inicializada"
    );

}

/* ==========================================
   ABRIR / RECOLHER MENU
========================================== */

window.toggleMenu = function () {

    const sidebar =
        document.querySelector(".sidebar");

    if (!sidebar) {
        return;
    }

    sidebar.classList.toggle(
        "collapsed"
    );

    const recolhido =
        sidebar.classList.contains(
            "collapsed"
        );

    salvarEstadoMenu(recolhido);

};

/* ==========================================
   INICIALIZAÇÃO
========================================== */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        restaurarMenu,
        { once: true }
    );

} else {

    restaurarMenu();

}