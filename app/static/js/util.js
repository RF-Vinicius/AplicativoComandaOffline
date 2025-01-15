
function criarListaCarousel(data, idContainer) {
    const listaContainer = document.getElementById(idContainer);
    listaContainer.innerHTML = '';

    data['Categorias'].forEach(favorito => {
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
            produto.href = '/opcao?idOpcao=' + produtoData.id;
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


async function fetchMaisPedidos(idContainer, idCategoria = null) {
    try {
        // Faz a requisição para a rota Flask que retorna o JSON
        const response = idCategoria ? await fetch(`/getCategoriaOpcao/${idCategoria}`) : await fetch('/getCategoriaOpcao');
        const data = await response.json();

        // Chama a função para criar a lista com os dados recebidos
        criarListaCarousel(data, idContainer);
    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}



function renderStatusPedidos(idStatus, dataEntrega) {
    const containerStatus = document.createElement("div");
    containerStatus.classList.add("container-status");

    switch (parseInt(idStatus)) {
        case 1:
            containerStatus.style.backgroundColor = "#DCDFE2";
            containerStatus.innerHTML = `
                <h4>Pendente</h4>
            `;
            break;
        case 2:
            containerStatus.style.backgroundColor = "#87C0FF";
            containerStatus.innerHTML = `
                <h4>Em preparação</h4>
            `;
            break;
        case 3:
            containerStatus.style.backgroundColor = "#61CD7A";
            containerStatus.innerHTML = `
                <h4>Pronto</h4>
            `;
            break;
        case 4:
            containerStatus.style.backgroundColor = "#61CD7A";
            containerStatus.innerHTML = `
                <h4>Entregue ${dataEntrega}</h4>
            `;
            break;
        case 5:
            containerStatus.style.backgroundColor = "#FF6C6C";
            containerStatus.innerHTML = `
                <h4>Cancelado</h4>
            `;
            break;
        default:
            containerStatus.innerHTML = `
                <h4>Status desconhecido</h4>
            `;
            break;
    }

    return containerStatus;

}


function setUrlParam(key, value) {
    const url = new URL(window.location.href); 
    url.searchParams.set(key, value);         
    window.history.pushState({}, '', url);   
}

