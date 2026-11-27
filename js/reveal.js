// 1. Dados da Lista de Presentes (fácil de editar ou expandir)
const presentes = [
    { id: 1, nome: "Jogo de Panelas Antiaderente", categoria: "cozinha", preco: "R$ 280,00", icone: "restaurant-outline" },
    { id: 2, nome: "Cafeteira Elétrica", categoria: "cozinha", preco: "R$ 160,00", icone: "cafe-outline" },
    { id: 3, nome: "Kit Taças de Vinho (6 un.)", categoria: "cozinha", preco: "R$ 120,00", icone: "wine-outline" },
    { id: 4, nome: "Manta Tricô para Sofá", categoria: "sala", preco: "R$ 110,00", icone: "layers-outline" },
    { id: 5, nome: "Luminária de Chão Minimalista", categoria: "sala", preco: "R$ 190,00", icone: "bulb-outline" },
    { id: 6, nome: "Jogo de Cama Queen 400 Fios", categoria: "quarto", preco: "R$ 240,00", icone: "bed-outline" },
    { id: 7, nome: "Kit Toalhas de Banho Gigantes", categoria: "quarto", preco: "R$ 150,00", icone: "water-outline" },
    { id: 8, nome: "Air Fryer Digital", categoria: "cozinha", preco: "R$ 350,00", icone: "flame-outline" }
];

const gridPresentes = document.getElementById("lista-presentes");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const modal = document.getElementById("modal-presente");
const modalTitulo = document.getElementById("modal-titulo");
const modalValor = document.getElementById("modal-valor");

// 2. Renderizar Cards de Presentes
function renderizarPresentes(filtro = "todos") {
    gridPresentes.innerHTML = "";

    const filtrados = filtro === "todos"
        ? presentes
        : presentes.filter(item => item.categoria === filtro);

    filtrados.forEach(item => {
        const card = document.createElement("div");
        card.className = "card-presente";
        card.innerHTML = `
            <div class="presente-icone-topo">
                <ion-icon name="${item.icone}"></ion-icon>
            </div>
            <div class="presente-info">
                <span class="presente-categoria">${item.categoria}</span>
                <h3>${item.nome}</h3>
                <p class="presente-preco">${item.preco}</p>
                <button class="btn-presentear" onclick="abrirModalPresente('${item.nome}', '${item.preco}')">
                    Presentear
                </button>
            </div>
        `;
        gridPresentes.appendChild(card);
    });
}

// 3. Filtros por Categoria
botoesFiltro.forEach(btn => {
    btn.addEventListener("click", () => {
        botoesFiltro.forEach(b => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        renderizarPresentes(btn.dataset.categoria);
    });
});

// 4. Controle do Modal Reserva
function abrirModalPresente(nome, preco) {
    modalTitulo.textContent = nome;
    modalValor.textContent = preco;
    modal.classList.add("aberto");
}

document.getElementById("fechar-modal").addEventListener("click", () => {
    modal.classList.remove("aberto");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("aberto");
});

const btnWhatsapp = document.getElementById("btn-whatsapp-presente");
const inputNomeConvidado = document.getElementById("nome-convidado");

// Número fictício ilustrativo para portfólio (formato: 55 + DDD + número)
const TELEFONE_CASAL = "+555184726140";

let presenteSelecionado = { nome: "", preco: "" };

function atualizarLinkWhatsapp() {
    const nomeVisitante = inputNomeConvidado.value.trim();
    const saudacao = nomeVisitante ? `Oi Carol e Gaab! Aqui é ${nomeVisitante}.` : `Oi Carol e Gaab!`;
    const mensagem = `${saudacao} Gostaria de presentear vocês com: *${presenteSelecionado.nome}* (${presenteSelecionado.preco}) da lista do Chá de Casa Nova!`;

    btnWhatsapp.href = `https://wa.me/${TELEFONE_CASAL}?text=${encodeURIComponent(mensagem)}`;
}

function abrirModalPresente(nome, preco) {
    presenteSelecionado = { nome, preco };
    modalTitulo.textContent = nome;
    modalValor.textContent = preco;
    inputNomeConvidado.value = "";
    atualizarLinkWhatsapp();
    modal.classList.add("aberto");
}

inputNomeConvidado.addEventListener("input", atualizarLinkWhatsapp);

document.getElementById("fechar-modal").addEventListener("click", () => {
    modal.classList.remove("aberto");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("aberto");
});

// 5. Menu Mobile
const menuToggle = document.querySelector(".menu-toggle");
const menuPrincipal = document.getElementById("menu-principal");
const navbar = document.getElementById("navbar");
const iconeMenu = menuToggle.querySelector("ion-icon");

menuToggle.addEventListener("click", () => {
    const aberto = menuPrincipal.classList.toggle("ativo");
    navbar.classList.toggle("menu-aberto", aberto);
    iconeMenu.setAttribute("name", aberto ? "close-outline" : "menu-outline");
});

document.querySelectorAll("#menu-principal a").forEach(link => {
    link.addEventListener("click", () => {
        menuPrincipal.classList.remove("ativo");
        navbar.classList.remove("menu-aberto");
        iconeMenu.setAttribute("name", "menu-outline");
    });
});

// 6. ScrollReveal (Animações suaves)
const sr = ScrollReveal({
    distance: "40px",
    duration: 1000,
    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    reset: false
});

sr.reveal(".efeito-texto", { origin: "bottom" });
sr.reveal(".efeito-foto", { origin: "bottom", delay: 200 });
sr.reveal(".efeito-texto2", { origin: "bottom" });
sr.reveal(".efeito-foto2", { origin: "bottom", delay: 200 });

// Inicializa a lista ao carregar a página
renderizarPresentes();

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("rolagem");
    } else {
        navbar.classList.remove("rolagem");
    }
});
