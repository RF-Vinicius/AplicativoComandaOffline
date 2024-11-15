function criarListaTiposCardapio(tipoCardapio){
    const listaContainer = document.getElementById('lista-tipo-cardapio');
    listaContainer.innerHTML = ''; // Limpa o container

    tipoCardapio.forEach(tipo => {
        pathImg = tipo.pathImg;
        descricao = tipo.descricao;

        const linkCardapio = document.createElement('a');
        linkCardapio.href = '/search?idTipo=' + tipo.id;

        const cardTipo = document.createElement('div');
        cardTipo.className = 'card-tipo-cardapio';

        const img = document.createElement('img');
        img.src = "/static/imagensCardapio/" + pathImg;
        img.alt = descricao;

        const nome = document.createElement('p');
        nome.textContent = tipo.descricao;

        cardTipo.appendChild(img);
        cardTipo.appendChild(nome);

        linkCardapio.appendChild(cardTipo);

        listaContainer.appendChild(linkCardapio);

    }); 
}



async function fetchTiposCardapio() {
    try {
        // Faz a requisição para a rota Flask que retorna o JSON
        const response = await fetch('/getTipoCardapio');
        const tiposCardapio = await response.json();

        // Chama a função para criar a lista com os dados recebidos
        criarListaTiposCardapio(tiposCardapio);
    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}




document.addEventListener('DOMContentLoaded', () => {
    fetchTiposCardapio();
    fetchMaisPedidos("lista-mais-pedidos");
});
