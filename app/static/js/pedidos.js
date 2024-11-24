var pedidos = [];

// Função para buscar e renderizar os pedidos

function renderStatusPedidos(idStatus, dataEntrega) {
    const containerStatus = document.createElement("div");
    containerStatus.classList.add("container-status");

    switch (parseInt(idStatus)) {
        case 1:
            containerStatus.style.backgroundColor = "#DCDFE2";
            containerStatus.innerHTML = `
                <h4>Solicitado</h4>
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
                <h4>Entregue ${dataEntrega}</h4>
            `;
            break;
        case 4:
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

function renderPedidos(pedidos, isFiltered = false) {
    try {
        // Selecionando o elemento HTML onde os pedidos serão renderizados
        const listaPedidos = document.getElementById("lista-pedidos");

        // Limpando qualquer conteúdo existente
        listaPedidos.innerHTML = "";

        // Criando a listagem de pedidos
        if (pedidos.length === 0 && !isFiltered) {
            listaPedidos.innerHTML = `
                <div class="container-empty-pedido">
                    <img src="/static/img/empty.png" alt="Caixa vazia">
                    <h2>Nenhum pedido por aqui!</h2>
                    <button class="btn" id="btn-empty" onclick="window.location.href='/search'">Faça o primeiro pedido</button>
                </div>
            `;
        } else if (isFiltered && pedidos.length === 0) {
            listaPedidos.innerHTML = `
                <div class="container-empty-pedido">
                    <img src="/static/img/empty.png" alt="Caixa vazia">
                    <h2>Nenhum pedido encontrado</h2>
                    <h6>Altere os filtros e tente novamente</h6>
                </div>
            `;
        } 
        
        else {
            pedidos
            .forEach(pedido => {
                const pedidoDiv = document.createElement("a");
                pedidoDiv.href = `/opcao?idOpcao=${pedido.idOpcao}`;
                pedidoDiv.classList.add("card-pedido", "mb-0", "row", "align-items-center");

                const pedidoImg = document.createElement("div");
                pedidoImg.classList.add("col-3", "card-img-container");
                pedidoImg.innerHTML = `
                <img class="card-img" src="/static/imagensCardapio/${pedido.pathImg}" alt="Imagem do pedido">
                `
                const pedidoBody = document.createElement("div");
                pedidoBody.classList.add("card-body", "col-7");

                const statusContainer = renderStatusPedidos(pedido.status, pedido.dataEntrega);
                pedidoBody.appendChild(statusContainer); // Adiciona o status ao corpo do card

                pedidoBody.innerHTML += `
                    <h3>${pedido.descricao}</h3>
                    <h4>R$ ${pedido.preco.toFixed(2)}</h4>
                    <h4>${pedido.observacaoPedido || ''}</h4>
                   <h4>${new Date(pedido.data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</h4>
                `;

                const pedidoQuantidade = document.createElement("div");
                pedidoQuantidade.classList.add("card-quantidade", "col-2");
                pedidoQuantidade.innerHTML = `
                    <h4>Qtd: ${pedido.quantidadePedido}</h4>
                `;


                pedidoDiv.appendChild(pedidoImg);
                pedidoDiv.appendChild(pedidoBody);
                pedidoDiv.appendChild(pedidoQuantidade);

                // Adicionando o card à lista de pedidos
                listaPedidos.appendChild(pedidoDiv);
                listaPedidos.appendChild(document.createElement("hr"));
            });}

    } catch (error) {
        console.error(error);
        document.getElementById("lista-pedidos").innerHTML = `
            <div class="alert alert-danger">Erro ao carregar os pedidos. Tente novamente mais tarde.</div>
        `;
    }
}

function renderFilters(categorias, statusPedidos) {
    const selectCategoria = document.getElementById("select-categoria");
    const selectStatus = document.getElementById("select-status");

    // Adicionando as opções de categoria
    categorias.forEach(categoria => {
        const option = document.createElement("option");
        option.value = categoria.idCategoria;
        option.text = categoria.descricaoCategoria;
        selectCategoria.appendChild(option);
    });

    let optionCategoria = document.createElement('option');
    optionCategoria.value = -1;
    optionCategoria.textContent = 'Todas as categorias';
    optionCategoria.selected = true;
    selectCategoria.appendChild(optionCategoria);

    // Adicionando as opções de status
    statusPedidos.forEach(status => {
        const option = document.createElement("option");
        option.value = status.status;
        switch (parseInt(status.status)) {
            case 1:
                option.text = 'Solicitado';
                break;
            case 2:
                option.text = 'Em preparação';
                break;
            case 3:
                option.text = 'Entregue';
                break;
            case 4:
                option.text = 'Cancelado';
                break;
        }
        selectStatus.appendChild(option);
    });

    let optionStatus = document.createElement('option');
    optionStatus.value = -1;
    optionStatus.textContent = 'Todos os status';
    optionStatus.selected = true;
    selectStatus.appendChild(optionStatus);
}

function renderComanda(idComanda) {

    const comanda = document.getElementById('comanda');
    comanda.innerHTML = `
        <h6>Comanda: ${idComanda}</h6>
    `;

}


function filterPedidos() {

    const idCategoria = document.getElementById('select-categoria').value;
    const idStatus = document.getElementById('select-status').value;

    // Filtra as categorias e suas opções com base no termo de busca e na categoria selecionada
    const categoriasFiltradas = pedidos
        .map(pedido => {
            // Verifica se a categoria corresponde ao idTipo
            const correspondeCategoria = idCategoria === '-1' || pedido.idCategoria.toString() === idCategoria;
            const correspondeStatus = idStatus === '-1' || pedido.status.toString() === idStatus;

            return correspondeCategoria && correspondeStatus ? pedido : null;

        })
        .filter(pedido => pedido !== null); // Remove categorias vazias

    // Renderiza as opções filtradas
    renderPedidos(categoriasFiltradas, true);
}

function renderBotaoPedirConta() {
    const botaoPedirConta = document.getElementById('btn-pedir-conta');

    if (pedidos.length != 0) {
        let contaTotal = 0;
        pedidos.forEach(pedido => {
            if(pedido.status != 4) {
                contaTotal += pedido.preco * pedido.quantidadePedido;
            }
        })

        botaoPedirConta.innerHTML = `
            <h6>Pedir a conta R$ ${contaTotal.toFixed(2)}</h6>
        `;

    }else {
        botaoPedirConta.classList.add('d-none');
    }
}

async function fetchData() {
    try {
        const response = await fetch('/pedidos/getPedidos');
        const data = await response.json();
        const categorias = data["categorias"];
        const statusPedidos = data["status"];
        const idComanda = data["idComanda"];

        pedidos = data["pedidos"];


        renderPedidos(pedidos);
        renderFilters(categorias, statusPedidos);
        renderComanda(idComanda);
        renderBotaoPedirConta();

        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}

// Exemplo de uso: Chamar a função quando a página é carregada
document.addEventListener("DOMContentLoaded", () => {
    fetchData();

    document.getElementById('select-categoria').addEventListener('change', filterPedidos);
    document.getElementById('select-status').addEventListener('change', filterPedidos);
});
