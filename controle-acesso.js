/* ==========================================
   CONTROLE DE ACESSO
   DESCOMPLICA O CRU
========================================== */

import {
    auth,
    db
} from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* ==========================================
   ELEMENTOS
========================================== */

const areaUsuario =
    document.getElementById("areaUsuario");

const menuEnquadramento =
    document.getElementById("menuEnquadramento");

const menuCredIA =
    document.getElementById("menuCredIA");

const menuEmpreendimento =
    document.getElementById("menuEmpreendimento");

const menuSimulador =
    document.getElementById("menuSimulador");

const menuAmbiental =
    document.getElementById("menuAmbiental");

const menuDownloads =
    document.getElementById("menuDownloads");

const menuAdmin =
    document.getElementById("menuAdmin");

const btnHeroEnquadramento =
    document.getElementById("btnHeroEnquadramento");

const areaRestrita =
    document.getElementById("areaRestrita");

const conteudoProtegido =
    document.getElementById("conteudoProtegido");

/* ==========================================
   CONFIGURAÇÕES
========================================== */

const moduloAtual =
    document.body.dataset.modulo || "";

const menusProtegidos = [
    [menuEnquadramento, "enquadramento.html"],
    [menuCredIA, "credia.html"],
    [menuEmpreendimento, "empreendimento.html"],
    [menuSimulador, "simulador.html"],
    [menuAmbiental, "ambiental.html"],
    [menuDownloads, "downloads.html"]
];

/* ==========================================
   ESTADO VISUAL DA CONTA
========================================== */

function salvarEstadoVisual(estado) {

    try {

        localStorage.setItem(
            "ultimoEstadoConta",
            estado
        );

    } catch (erro) {

        console.warn(
            "Não foi possível salvar o estado visual.",
            erro
        );

    }

}

/* ==========================================
   LOGOUT
========================================== */

window.logout = async function () {

    try {

        await signOut(auth);

        salvarEstadoVisual("visitante");

        window.location.replace(
            "index.html"
        );

    } catch (erro) {

        console.error(
            "Erro ao sair da conta:",
            erro
        );

        alert(
            "Não foi possível encerrar a sessão."
        );

    }

};

/* ==========================================
   BLOQUEAR MENUS
========================================== */

function bloquearMenus(destino = "login.html") {

    menusProtegidos.forEach(([menu]) => {

        if (!menu) {
            return;
        }

        menu.classList.add(
            "menu-bloqueado"
        );

        menu.onclick = (evento) => {

            evento.preventDefault();

            window.location.href = destino;

        };

    });

    if (btnHeroEnquadramento) {

        btnHeroEnquadramento.onclick = (evento) => {

            evento.preventDefault();

            window.location.href = destino;

        };

    }

}

/* ==========================================
   LIBERAR MENUS
========================================== */

function liberarMenus() {

    menusProtegidos.forEach(([menu, destino]) => {

        if (!menu) {
            return;
        }

        menu.classList.remove(
            "menu-bloqueado"
        );

        menu.onclick = null;

        menu.href = destino;

    });

    if (btnHeroEnquadramento) {

        btnHeroEnquadramento.onclick = null;

        btnHeroEnquadramento.href =
            "enquadramento.html";

    }

}

/* ==========================================
   VISITANTE
========================================== */

function configurarVisitante() {

    salvarEstadoVisual("visitante");

    if (areaUsuario) {

        areaUsuario.innerHTML = `

            <button
                type="button"
                id="btnLogin"
                class="btn-login"
                onclick="window.location.href='login.html'"
            >
                👤 Entrar
            </button>

        `;

    }

    if (menuAdmin) {

        menuAdmin.style.display = "none";

    }

    bloquearMenus();

    if (areaRestrita) {

        areaRestrita.style.display = "block";

    }

    if (conteudoProtegido) {

        conteudoProtegido.style.display = "none";

    }

    if (moduloAtual === "admin") {

        window.location.replace(
            "index.html"
        );

    }

}

/* ==========================================
   MENU SUSPENSO DO USUÁRIO
========================================== */

function configurarMenuUsuario() {

    const botao =
        document.getElementById(
            "btnMenuUsuario"
        );

    const dropdown =
        document.getElementById(
            "menuUsuarioDropdown"
        );

    if (!botao || !dropdown) {
        return;
    }

    function fecharMenu() {

        dropdown.hidden = true;

        botao.setAttribute(
            "aria-expanded",
            "false"
        );

    }

    botao.addEventListener(
        "click",
        (evento) => {

            evento.stopPropagation();

            const abrir = dropdown.hidden;

            dropdown.hidden = !abrir;

            botao.setAttribute(
                "aria-expanded",
                String(abrir)
            );

        }
    );

    document.addEventListener(
        "click",
        (evento) => {

            if (
                !botao.contains(evento.target) &&
                !dropdown.contains(evento.target)
            ) {

                fecharMenu();

            }

        }
    );

    document.addEventListener(
        "keydown",
        (evento) => {

            if (
                evento.key === "Escape" &&
                !dropdown.hidden
            ) {

                fecharMenu();

                botao.focus();

            }

        }
    );

}

/* ==========================================
   EXIBIR USUÁRIO NO CABEÇALHO
========================================== */

function exibirMenuUsuario(
    nomeUsuario,
    informacaoPlano
) {

    if (!areaUsuario) {
        return;
    }

    areaUsuario.innerHTML = `

        <div class="menu-usuario-container">

            <button
                type="button"
                id="btnMenuUsuario"
                class="btn-usuario"
                aria-label="Abrir menu da conta"
                aria-expanded="false"
                aria-controls="menuUsuarioDropdown"
            >

                <span class="icone-usuario">
                    👤
                </span>

                <span>
                    Minha Conta
                </span>

                <span class="seta-usuario">
                    ▼
                </span>

            </button>

            <div
                id="menuUsuarioDropdown"
                class="menu-usuario-dropdown"
                hidden
            >

                <div class="menu-usuario-info">

                    <div
                        id="nomeUsuarioMenu"
                        class="menu-usuario-nome"
                    ></div>

                    <div
                        id="planoUsuarioMenu"
                        class="menu-usuario-plano"
                    ></div>

                </div>

                <a
                    href="perfil.html"
                    class="menu-usuario-opcao"
                >
                    👤 Meu Perfil
                </a>

                <button
                    type="button"
                    class="menu-usuario-opcao menu-usuario-sair"
                    onclick="logout()"
                >
                    🚪 Sair
                </button>

            </div>

        </div>

    `;

    document.getElementById(
        "nomeUsuarioMenu"
    ).textContent =
        nomeUsuario || "Usuário";

    document.getElementById(
        "planoUsuarioMenu"
    ).textContent =
        informacaoPlano || "";

    configurarMenuUsuario();

}

/* ==========================================
   EXIBIR BLOQUEIO
========================================== */

function exibirBloqueio(mensagem) {

    bloquearMenus("index.html");

    if (areaRestrita) {

        areaRestrita.style.display = "block";

        areaRestrita.innerHTML = `

            <h2>
                🔒 Acesso Bloqueado
            </h2>

            <p style="margin-top:15px;">
                ${mensagem}
            </p>

            <p style="margin-top:10px;">
                Entre em contato para ativar
                ou regularizar sua assinatura.
            </p>

        `;

    }

    if (conteudoProtegido) {

        conteudoProtegido.style.display = "none";

    }

}

/* ==========================================
   USUÁRIO LOGADO
========================================== */

async function configurarUsuario(user) {

    salvarEstadoVisual("logado");

    if (menuAdmin) {

        menuAdmin.style.display = "none";

    }

    let nomeUsuario =
        user.email || "Usuário";

    let informacaoPlano =
        "Verificando assinatura...";

    let perfil = "usuario";

    let status = "inativo";

    let plano = "";

    let trialExpirado = false;

    let cadastroValido = false;

    try {

        const usuarioRef =
            doc(
                db,
                "usuarios",
                user.uid
            );

        const usuarioSnap =
            await getDoc(usuarioRef);

        if (usuarioSnap.exists()) {

            cadastroValido = true;

            const dados =
                usuarioSnap.data();

            perfil = String(
                dados.perfil || "usuario"
            ).toLowerCase();

            status = String(
                dados.status || "inativo"
            ).toLowerCase();

            plano = String(
                dados.plano || ""
            ).toLowerCase();

            if (
                typeof dados.nome === "string" &&
                dados.nome.trim() !== ""
            ) {

                nomeUsuario =
                    dados.nome.trim();

            }

            /* MASTER */

            if (perfil === "master") {

                informacaoPlano =
                    "⭐ Master";

            }

            /* MENSAL */

            else if (plano === "mensal") {

                informacaoPlano =
                    "📆 Plano Mensal";

            }

            /* ANUAL */

            else if (plano === "anual") {

                informacaoPlano =
                    "📅 Plano Anual";

            }

            /* TRIAL */

            else if (plano === "trial") {

                let dataFim = null;

                if (
                    dados.trialFim &&
                    typeof dados.trialFim.toDate === "function"
                ) {

                    dataFim =
                        dados.trialFim.toDate();

                }

                if (
                    !dataFim ||
                    dataFim.getTime() <= Date.now()
                ) {

                    trialExpirado = true;

                    informacaoPlano =
                        "⚠ Trial Expirado";

                } else {

                    const diasRestantes =
                        Math.max(
                            1,
                            Math.ceil(
                                (
                                    dataFim.getTime() -
                                    Date.now()
                                ) /
                                86400000
                            )
                        );

                    informacaoPlano =
                        `🕒 Trial: ${diasRestantes} dias restantes`;

                }

            }

            else {

                informacaoPlano =
                    "⚠ Plano não definido";

            }

        } else {

            informacaoPlano =
                "⚠ Cadastro não encontrado";

        }

    } catch (erro) {

        console.error(
            "Erro ao buscar usuário:",
            erro
        );

        informacaoPlano =
            "⚠ Erro ao verificar assinatura";

    }

    /* CABEÇALHO */

    exibirMenuUsuario(
        nomeUsuario,
        informacaoPlano
    );

    /* ADMINISTRAÇÃO */

    if (moduloAtual === "admin") {

        if (
            !cadastroValido ||
            perfil !== "master"
        ) {

            window.location.replace(
                "index.html"
            );

            return;

        }

    }

    /* VERIFICAR PERMISSÕES */

    const acessoLiberado =
        cadastroValido &&
        (
            perfil === "master" ||
            (
                status === "ativo" &&
                !trialExpirado &&
                (
                    plano === "mensal" ||
                    plano === "anual" ||
                    plano === "trial"
                )
            )
        );

    if (!acessoLiberado) {

        let mensagem =
            "Sua conta não possui uma assinatura ativa.";

        if (!cadastroValido) {

            mensagem =
                "Não foi possível validar seu cadastro.";

        } else if (trialExpirado) {

            mensagem =
                "Seu período de avaliação expirou.";

        } else if (status !== "ativo") {

            mensagem =
                "Sua conta está inativa ou bloqueada.";

        }

        exibirBloqueio(mensagem);

        return;

    }

    /* MOSTRAR ADMIN APENAS PARA MASTER */

    if (
        perfil === "master" &&
        menuAdmin
    ) {

        menuAdmin.style.display =
            "flex";

    }

    /* LIBERAR MÓDULOS */

    liberarMenus();

    if (areaRestrita) {

        areaRestrita.style.display =
            "none";

    }

    if (conteudoProtegido) {

        conteudoProtegido.style.display =
            "block";

    }

}

/* ==========================================
   MONITORAR LOGIN
========================================== */

onAuthStateChanged(
    auth,
    async (user) => {

        if (user) {

            await configurarUsuario(user);

        } else {

            configurarVisitante();

        }

    }
);