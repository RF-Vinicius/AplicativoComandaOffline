let cardapioOpcao = 0;

function preencherSelectCardapioTipo(tipoCardapio, idTipo) {
    const select = document.getElementById('serach-categoria-cardapio');
    select.innerHTML = '';
    var emptyIdTipo = true;

    tipoCardapio.forEach(tipo => {
        let option = document.createElement('option');
        option.value = tipo.id;
        option.textContent = tipo.descricao;

        if (idTipo && tipo.id == idTipo) {
            option.selected = true;
            emptyIdTipo = false;
        }

        select.appendChild(option);
    });

    let option = document.createElement('option');
    option.value = -1;
    option.textContent = 'Todas as categorias';
    if (emptyIdTipo) {
        option.selected = true;
    }
    select.appendChild(option);
}

async function fetchTiposCardapioSearch() {
    try {
        const response = await fetch('/getTipoCardapio');
        const tiposCardapio = await response.json();
        const urlParams = new URLSearchParams(window.location.search);
        const idTipo = urlParams.get('idTipo');

        preencherSelectCardapioTipo(tiposCardapio, idTipo);
    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}

async function fetchOpcoes() {
    try {
        const response = await fetch('/getCategoriaOpcao');
        const data = await response.json();
        cardapioOpcao = data.Categorias; // Agora cardapioOpcao é uma lista
        const urlParams = new URLSearchParams(window.location.search);
        const idTipo = urlParams.get('idTipo');
        if (idTipo){
            filtrarCardapio(idTipo);
        }else{
            renderizarOpcoes(data.Categorias);
        }
        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}

function renderizarOpcoes(categorias) {
    const listaContainer = document.getElementById('list-opcoes');
    listaContainer.innerHTML = '';

    categorias.forEach(categoria => {
        const containerTipo = document.createElement('div');
        containerTipo.className = 'container-tipo';
        const tipoHTML = `<h3>${categoria.descricao}</h3>`;
        containerTipo.insertAdjacentHTML('beforeend', tipoHTML);
        
        categoria.categoriaOpcao.forEach(opcao => {
            const opcaoHTML = `
                <a class="item-cardapio" href="/opcao?idOpcao=${opcao.id}">
                    <div class="item-cardapio-descricoes">
                        <h4>${opcao.descricao}</h4>
                        <h5>R$ ${opcao.preco.toFixed(2)}</h5>
                        <p>${opcao.observacao || ''}</p>
                    </div>
                    <img src="/static/imagensCardapio/${opcao.pathImg}" alt="${opcao.descricao}" class="img-cardapio">
                </a>
                <hr>
            `;
            containerTipo.insertAdjacentHTML('beforeend', opcaoHTML);
        });
        listaContainer.insertAdjacentHTML('beforeend', containerTipo.outerHTML);
    });
}

function filtrarCardapio(tipo = null) {
    const termoBusca = document.getElementById('search-cardapio').value.toLowerCase();
    const idTipo = tipo==null ? tipo : document.getElementById('serach-categoria-cardapio').value;


    // Filtra as categorias e suas opções com base no termo de busca e na categoria selecionada
    const categoriasFiltradas = cardapioOpcao
        .map(categoria => {
            // Verifica se a categoria corresponde ao idTipo
            const correspondeCategoria = idTipo === '-1' || categoria.id.toString() === idTipo;

            // Filtra as opções dentro da categoria
            const opcoesFiltradas = categoria.categoriaOpcao.filter(opcao => {
                const correspondeBusca = termoBusca === '' || opcao.descricao.toLowerCase().includes(termoBusca);
                return correspondeCategoria && correspondeBusca;
            });

            // Retorna a categoria apenas se tiver opções que correspondem à busca
            return opcoesFiltradas.length > 0 ? { ...categoria, categoriaOpcao: opcoesFiltradas } : null;
        })
        .filter(categoria => categoria !== null); // Remove categorias vazias

    // Renderiza as opções filtradas
    renderizarOpcoes(categoriasFiltradas);
}


document.addEventListener('DOMContentLoaded', () => {
    fetchTiposCardapioSearch();
    fetchOpcoes();

    // Registra os eventos de filtro sem executá-los imediatamente
    document.getElementById('search-cardapio').addEventListener('input', filtrarCardapio);
    document.getElementById('serach-categoria-cardapio').addEventListener('change', filtrarCardapio);
});
