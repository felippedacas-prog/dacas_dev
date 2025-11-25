let cardConteiner = document.querySelector(".card-container");
let dados = []
const botaoBusca = document.getElementById('botao-busca');
const campoBusca = document.getElementById('campo-busca');

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(cardsParaRenderizar) {
    cardConteiner.innerHTML = "";

    if (cardsParaRenderizar.length === 0) {
        cardConteiner.innerHTML = `<p class="sem-resultados">Nenhum resultado encontrado.</p>`;
        return;
    }

    for (let dado of cardsParaRenderizar) {
        let article = document.createElement("article");
        article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardConteiner.appendChild(article);
    }
}

async function carregarDados() {
    const resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

botaoBusca.addEventListener('click', iniciarBusca);
carregarDados(); // Carrega os dados iniciais ao carregar a página