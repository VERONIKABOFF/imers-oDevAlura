const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("input[type='text']");

let dados = [];

// Função para buscar os dados do JSON apenas uma vez
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (const dado of items) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = ` 
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados assim que a página é aberta
document.addEventListener("DOMContentLoaded", carregarDados);