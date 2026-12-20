import {
    auth,
    db
}
from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* ==========================================
   ELEMENTOS
========================================== */

const areaUsuario =
    document.getElementById(
        "areaUsuario"
    );

const menuEnquadramento =
    document.getElementById(
        "menuEnquadramento"
    );

const menuCredIA =
    document.getElementById(
        "menuCredIA"
    );

const menuAdmin =
    document.getElementById(
        "menuAdmin"
    );

const btnHeroEnquadramento =
    document.getElementById(
        "btnHeroEnquadramento"
    );

const areaRestrita =
    document.getElementById(
        "areaRestrita"
    );

const conteudoProtegido =
    document.getElementById(
        "conteudoProtegido"
    );

const menuEmpreendimento =
    document.getElementById(
        "menuEmpreendimento"
    );

const menuSimulador =
    document.getElementById(
        "menuSimulador"
    );

const menuAmbiental =
    document.getElementById(
        "menuAmbiental"
    );

const menuDownloads =
    document.getElementById(
        "menuDownloads"
    );
	

/* ==========================================
   LOGOUT
========================================== */

window.logout =
async function () {

await signOut(auth);

try {

    localStorage.setItem(
        "ultimoEstadoConta",
        "visitante"
    );

} catch (erro) {

    console.warn(
        "Não foi possível atualizar o estado visual da conta."
    );

}

window.location.href =
    "index.html";

    catch (erro) {

        console.error(
            erro
        );

    }

};

/* ==========================================
   VISITANTE
========================================== */

function configurarVisitante() {

    if (areaUsuario) {

        areaUsuario.innerHTML = `

            <button
                id="btnLogin"
                class="btn-login"
                onclick="window.location.href='login.html'"
            >
                👤 Entrar
            </button>

        `;

    }

    if (menuAdmin) {

        menuAdmin.style.display =
            "none";

    }

    [
        menuEnquadramento,
        menuCredIA,
        menuEmpreendimento,
        menuSimulador,
        menuAmbiental,
        menuDownloads
    ].forEach(menu => {

        if (!menu) return;

        menu.classList.add(
            "menu-bloqueado"
        );

        menu.onclick = (e) => {

            e.preventDefault();

            window.location.href =
                "login.html";

        };

    });

    if (btnHeroEnquadramento) {

        btnHeroEnquadramento.onclick =
            (e) => {

                e.preventDefault();

                window.location.href =
                    "login.html";

            };

    }

    if (areaRestrita) {

        areaRestrita.style.display =
            "block";

    }

    if (conteudoProtegido) {

        conteudoProtegido.style.display =
            "none";

    }

    const moduloAtual =
        document.body.dataset.modulo;

    if (
        moduloAtual === "admin"
    ) {

        window.location.replace(
            "index.html"
        );

    }

}

    /* SALVAR ESTADO VISUAL DO VISITANTE */

    try {

        localStorage.setItem(
            "ultimoEstadoConta",
            "visitante"
        );

    } catch (erro) {

        console.warn(
            "Não foi possível salvar o estado visual da conta."
        );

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

    botao.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const abrir = dropdown.hidden;

        dropdown.hidden = !abrir;

        botao.setAttribute(
            "aria-expanded",
            String(abrir)
        );

    });

    document.addEventListener("click", (evento) => {

        if (
            !botao.contains(evento.target) &&
            !dropdown.contains(evento.target)
        ) {

            dropdown.hidden = true;

            botao.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

    document.addEventListener("keydown", (evento) => {

        if (
            evento.key === "Escape" &&
            !dropdown.hidden
        ) {

            dropdown.hidden = true;

            botao.setAttribute(
                "aria-expanded",
                "false"
            );

            botao.focus();

        }

    });

}

/* ==========================================
   USUÁRIO LOGADO
========================================== */

async function configurarUsuario(
    user
) {

    let nomeUsuario =
        user.email;

    let informacaoPlano =
        "";

    let perfil =
        "usuario";

    let status =
        "ativo";

    let trialExpirado =
        false;

    try {

        const usuarioRef =
            doc(
                db,
                "usuarios",
                user.uid
            );

        const usuarioSnap =
            await getDoc(
                usuarioRef
            );

        if (
            usuarioSnap.exists()
        ) {

            const dados =
    usuarioSnap.data();

console.log(
    "Dados Firestore:",
    dados
);

console.log(
    "Perfil Firestore:",
    dados.perfil
);

console.log(
    "Menu Admin:",
    menuAdmin
);

            perfil =
                dados.perfil || "usuario";

            status =
                dados.status || "ativo";

            if (menuAdmin) {

                menuAdmin.style.display =
                    "none";

            }

            if (
                dados.nome &&
                dados.nome.trim() !== ""
            ) {

                nomeUsuario =
                    dados.nome;

            }

            /* ==========================
               MASTER
            ========================== */

            if (
                perfil === "master"
            ) {

                informacaoPlano =
                    "⭐ Master";

                if (menuAdmin) {

                    menuAdmin.style.display =
                        "flex";

                }

            }

            /* ==========================
               TRIAL
            ========================== */

/* ==========================
   MENSAL
========================== */

else if (
    dados.plano === "mensal"
) {

    informacaoPlano =
        "📆 Plano Mensal";

}

/* ==========================
   ANUAL
========================== */

else if (
    dados.plano === "anual"
) {

    informacaoPlano =
        "📅 Plano Anual";

}

/* ==========================
   TRIAL
========================== */

else if (
    dados.plano === "trial"
) {

    const hoje =
        new Date();

    const dataFim =
        dados.trialFim
            ? dados.trialFim.toDate()
            : hoje;

    const diasRestantes =
        Math.max(
            0,
            Math.ceil(
                (
                    dataFim -
                    hoje
                )
                /
                (
                    1000 *
                    60 *
                    60 *
                    24
                )
            )
        );

    if (
        diasRestantes <= 0
    ) {

        trialExpirado =
            true;

        informacaoPlano =
            "⚠ Trial Expirado";

    }

    else {

        informacaoPlano =
            `🕒 Trial: ${diasRestantes} dias restantes`;

    }

}

else {

    informacaoPlano =
        "✅ Usuário Ativo";

}

        }

    }

    catch (erro) {

        console.error(
            "Erro ao buscar usuário:",
            erro
        );

    }

    /* ==========================
       TOPO
    ========================== */

/* ==========================================
   TOPO - MENU DO USUÁRIO
========================================== */

if (areaUsuario) {

    areaUsuario.innerHTML = `

        <div class="menu-usuario-container">

            <button
                type="button"
                id="btnMenuUsuario"
                class="btn-usuario"
                aria-expanded="false"
                aria-controls="menuUsuarioDropdown"
            >
                <span class="icone-usuario">👤</span>
                <span>Minha Conta</span>
                <span class="seta-usuario">▼</span>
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
    ).textContent = nomeUsuario || "Usuário";

    document.getElementById(
        "planoUsuarioMenu"
    ).textContent = informacaoPlano || "";

    configurarMenuUsuario();

}

    /* ==========================
       VERIFICAR MÓDULO PROTEGIDO
    ========================== */

    const moduloAtual =
        document.body.dataset.modulo;

if (

    moduloAtual === "admin" &&

    perfil !== "master"

) {

    window.location.replace(
        "index.html"
    );

    return;

}

const bloquearModulo =

    perfil !== "master" &&

    moduloAtual &&

    status !== "ativo";

    if (
        bloquearModulo
    ) {

        if (areaRestrita) {

            areaRestrita.style.display =
                "block";

            areaRestrita.innerHTML = `

                <h2>
                    🔒 Acesso Bloqueado
                </h2>

                <p style="margin-top:15px;">

                    Seu período de avaliação
                    expirou.

                </p>

                <p style="margin-top:10px;">

                    Entre em contato para
                    ativar uma assinatura
                    e continuar utilizando
                    o sistema.

                </p>

            `;

        }

        if (conteudoProtegido) {

            conteudoProtegido.style.display =
                "none";

        }

        return;

    }

    /* ==========================
       LIBERAR MÓDULOS
    ========================== */

    if (menuEnquadramento) {

        menuEnquadramento.classList.remove(
            "menu-bloqueado"
        );

        menuEnquadramento.href =
            "enquadramento.html";

    }

    if (menuCredIA) {

        menuCredIA.classList.remove(
            "menu-bloqueado"
        );

        menuCredIA.href =
            "credia.html";

    }
	
	if (menuEmpreendimento) {

    menuEmpreendimento.classList.remove(
        "menu-bloqueado"
    );

    menuEmpreendimento.href =
        "empreendimento.html";

}

if (menuSimulador) {

    menuSimulador.classList.remove(
        "menu-bloqueado"
    );

    menuSimulador.href =
        "simulador.html";

}

if (menuAmbiental) {

    menuAmbiental.classList.remove(
        "menu-bloqueado"
    );

    menuAmbiental.href =
        "ambiental.html";

}

if (menuDownloads) {

    menuDownloads.classList.remove(
        "menu-bloqueado"
    );

    menuDownloads.href =
        "downloads.html";

}

    if (btnHeroEnquadramento) {

        btnHeroEnquadramento.href =
            "enquadramento.html";

    }

    if (areaRestrita) {

        areaRestrita.style.display =
            "none";

    }

    if (conteudoProtegido) {

        conteudoProtegido.style.display =
            "block";

    }

}

    /* SALVAR ESTADO VISUAL DO USUÁRIO */

    try {

        localStorage.setItem(
            "ultimoEstadoConta",
            "logado"
        );

    } catch (erro) {

        console.warn(
            "Não foi possível salvar o estado visual da conta."
        );

    }

/* ==========================================
   MONITORAR LOGIN
========================================== */

onAuthStateChanged(

    auth,

    async (user) => {

        if (user) {

            await configurarUsuario(
                user
            );

        }

        else {

            configurarVisitante();

        }

    }

);