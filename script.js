// Variáveis para guardar a página atual e o nome digitado
let paginaAtual = 1;
let buscaAtual = "";

// Função principal que busca os personagens na API
async function buscarPersonagens(pagina = 1, nome = "") {
  const url = `https://rickandmortyapi.com/api/character?page=${pagina}&name=${nome}`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    const lista = document.getElementById("character-list");

    // Se for a primeira página, limpa os cards antigos
    if (pagina === 1) lista.innerHTML = "";

    // Cria um card para cada personagem
    dados.results.forEach(personagem => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${personagem.image}" alt="${personagem.name}">
        <h2>${personagem.name}</h2>
        <p>${personagem.species}</p>
      `;

      // Quando clicar no card, abre a página de detalhes
      card.addEventListener("click", () => {
        window.location.href = `character.html?id=${personagem.id}`;
      });

      lista.appendChild(card);
    });

    // Mostra ou esconde o botão "Carregar mais"
    const botaoMais = document.getElementById("load-more");
    botaoMais.style.display = dados.info.next ? "block" : "none";

  } catch (erro) {
    // Se algo der errado (ex: nome não encontrado)
    document.getElementById("character-list").innerHTML =
      "<p>Nenhum personagem encontrado.</p>";
    document.getElementById("load-more").style.display = "none";
  }
}

// Quando clicar no botão "Carregar mais"
document.getElementById("load-more").addEventListener("click", () => {
  paginaAtual++;
  buscarPersonagens(paginaAtual, buscaAtual);
});

// Quando digitar algo na busca
document.getElementById("search").addEventListener("input", (evento) => {
  buscaAtual = evento.target.value;
  paginaAtual = 1;
  buscarPersonagens(paginaAtual, buscaAtual);
});

// Ao abrir a página, carrega os primeiros personagens
buscarPersonagens();
