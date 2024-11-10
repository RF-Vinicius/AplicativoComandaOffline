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

function criarListaMaisPedidos(favoritos) {
    const listaContainer = document.getElementById('lista-mais-pedidos');
    listaContainer.innerHTML = '';

    favoritos['Categorias'].forEach(favorito => {
        // Cria o container da categoria
        const containerTipo = document.createElement('div');
        containerTipo.className = 'container-tipo-mais-pedido';

        const title = document.createElement('h2');
        title.textContent = favorito.descricao;
        containerTipo.appendChild(title);

        // Cria o container do carrossel
        const containerProdutos = document.createElement('div');
        containerProdutos.className = 'carousel slide';
        containerProdutos.setAttribute('data-ride', 'carousel');
        containerProdutos.setAttribute('id', 'carousel-' + favorito.id);

        const carouselInner = document.createElement('div');
        carouselInner.className = 'carousel-inner';
        containerProdutos.appendChild(carouselInner);

        // Variáveis para criação dinâmica de carousel items
        let carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item active';

        let produtoContainer = document.createElement('div');
        produtoContainer.className = 'produto-container';
        
        let countProduto = 0;

        favorito['categoriaOpcao'].forEach((produtoData, index) => {
            const produto = document.createElement('a');
            produto.href = '/produto?id=' + produtoData.id;
            produto.className = 'produto-item';

            // Cria o conteúdo do produto
            const img = document.createElement('img');
            img.src = "/static/imagensCardapio/" + produtoData.pathImg;
            img.alt = produtoData.descricao;
            img.className = 'img-produto';

            const descricao = document.createElement('p');
            descricao.textContent = produtoData.descricao;

            const preco = document.createElement('p');
            preco.textContent = 'R$ ' + produtoData.preco.toFixed(2).replace('.', ',');

            produto.appendChild(img);
            produto.appendChild(descricao);
            produto.appendChild(preco);
            produtoContainer.appendChild(produto);

            countProduto++;

            // Verifica se já adicionamos 4 produtos no item atual
            if (countProduto === 4 || index === favorito['categoriaOpcao'].length - 1) {
                carouselItem.appendChild(produtoContainer);
                carouselInner.appendChild(carouselItem);

                // Prepara um novo item do carrossel e reseta o container de produtos
                carouselItem = document.createElement('div');
                carouselItem.className = 'carousel-item';
                produtoContainer = document.createElement('div');
                produtoContainer.className = 'produto-container';
                countProduto = 0;
            }
        });

        // Adiciona os controles do carrossel
        const prevControl = document.createElement('a');
        prevControl.className = 'carousel-control-prev';
        prevControl.href = '#carousel-' + favorito.id;
        prevControl.setAttribute('role', 'button');
        prevControl.setAttribute('data-slide', 'prev');
        prevControl.innerHTML = '<span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="sr-only">Previous</span>';

        const nextControl = document.createElement('a');
        nextControl.className = 'carousel-control-next';
        nextControl.href = '#carousel-' + favorito.id;
        nextControl.setAttribute('role', 'button');
        nextControl.setAttribute('data-slide', 'next');
        nextControl.innerHTML = '<span class="carousel-control-next-icon" aria-hidden="true"></span><span class="sr-only">Next</span>';

        // Anexa tudo ao container do carrossel
        containerProdutos.appendChild(prevControl);
        containerProdutos.appendChild(nextControl);
        containerTipo.appendChild(containerProdutos);
        listaContainer.appendChild(containerTipo);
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


async function fetchMaisPedidos() {
    try {
        // Faz a requisição para a rota Flask que retorna o JSON
        const response = await fetch('/getCategoriaOpcao');
        const maisPedidos = await response.json();

        // Chama a função para criar a lista com os dados recebidos
        criarListaMaisPedidos(maisPedidos);
    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}



document.addEventListener('DOMContentLoaded', () => {
    fetchTiposCardapio();
    fetchMaisPedidos();
});
