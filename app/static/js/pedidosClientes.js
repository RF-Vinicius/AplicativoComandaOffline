var pedidos = [];

function filterPedidos() {
    const termoBusca = document.getElementById('search-pedidos').value.toLowerCase();
    const idCategoria = document.getElementById('serach-categoria').value;
    const idMesa = document.getElementById('serach-mesas').value;

    const pedidosFiltrados = pedidos.filter(pedido => {

        const correspondeCategoria = idCategoria === '-1' || pedido.idCategoria.toString() === idCategoria;
        const correspondeMesa = idMesa === '-1' || pedido.mesa.toString() === idMesa;

        const correspondeBusca = termoBusca === '' || 
            (pedido.nomeCliente && pedido.nomeCliente.toLowerCase().includes(termoBusca)) ||
            (pedido.descricao && pedido.descricao.toLowerCase().includes(termoBusca)) ||
            (pedido.observacaoPedido && pedido.observacaoPedido.toLowerCase().includes(termoBusca));

        return correspondeCategoria && correspondeMesa && correspondeBusca;
    });


    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');

    
    switch (page) {
        case "novo":
            renderPedidos(1, pedidosFiltrados);
            break;
        case "preparo":
            renderPedidos(2, pedidosFiltrados);
            break;
        case "pronto":
            renderPedidos(3, pedidosFiltrados);
            break;
    }
}


function renderPedidos(status, pedidosClientes = pedidos) {
    const list = document.getElementById('list-pedidos');
    list.innerHTML = '';
    var button = document.createElement('div')
    button.innerHTML = '';

    listPedidos = pedidosClientes.filter(pedido => pedido.status == status);

    if (listPedidos.length === 0) {
        list.innerHTML = `
                <div class="container-empty-pedido">
                    <img src="/static/img/empty.png" alt="Caixa vazia">
                    <h2>Nenhum pedido encontrado!</h2>
                </div>
            `;
        return;

    }
    listPedidos.forEach(pedido => {
        
        switch (parseInt(status)){
            case 1:
                button = `<div class="acoes-opcao-pedido">
                    <button onclick="updateStatus('5', ${pedido.idPedido})" class="btn-secundary-opcao">Recusar</button>
                    <button onclick="updateStatus('2', ${pedido.idPedido})" class="btn-primary-opcao">Aceitar</button>
                </div>`;
                break;
            case 2:
                button = `<div class="acoes-opcao-pedido">
                    <button onclick="updateStatus('5', ${pedido.idPedido})" class="btn-secundary-opcao">Recusar</button>
                    <button onclick="updateStatus('3', ${pedido.idPedido})" class="btn-primary-opcao">Pronto</button>
                </div>`;
                break;
            case 3:
                button = `<div class="acoes-opcao-pedido">
                    <button onclick="updateStatus('5', ${pedido.idPedido})" class="btn-secundary-opcao">Recusar</button>
                    <button onclick="updateStatus('4', ${pedido.idPedido})" class="btn-primary-opcao">Entregue</button>
                </div>`;
                break;

        }

        const opcaoHTML = `
            
            <div class="container-opcao-pedido">
                <div class="descricao-container">
                    <div class="descricao-opcao-pedido">
                        <h3>Mesa ${pedido.mesa || '--'}</h4>
                        <h4>${pedido.descricao}</h5>
                        <h5>Observação: ${pedido.observacaoPedido || '--'}</h5>
                        <h5>Quantidade: ${pedido.quantidadePedido || '--'}</h5>
                        <h5>${pedido.nomeCliente}</h5>
                    </div>

                    <div class="hour-opcao-pedido">
                        <h5>${new Date(pedido.data).toLocaleString("pt-BR", {timeStyle: "short" })}</h5>
                    </div>

                </div>

                ${button}
            </div>
            
        `;
  
        list.insertAdjacentHTML('beforeend', opcaoHTML);
        
    });
}


async function updateStatus(novoStatus, idPedido) {
    try {
        const response = await fetch(`/pedidos/updateStatus`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ idPedido, novoStatus }),
        });

        if (response.ok) {
            const result = await response.json();
            console.log(result.message);

            pedidos = pedidos.map(pedido =>
                pedido.idPedido === idPedido ? { ...pedido, status: novoStatus } : pedido
            );

            if (parseInt(novoStatus) == 3) {
                renderMenu("preparo");
            } else if (parseInt(novoStatus) == 4) {
                renderMenu("pronto");
            } else {
             renderMenu("novo");
            }

        } else {
            console.error('Erro ao atualizar status do pedido.');
        }
    } catch (error) {
        console.error('Erro ao chamar o backend:', error);
    }
}


function renderMenu(page) {

    setUrlParam('page', page);

    const novo = document.getElementById('menu-novos');
    const preparo = document.getElementById('menu-preparo');
    const pronto = document.getElementById('menu-pronto');

    let count_novo = 0;
    let count_preparo = 0;
    let count_pronto = 0;
    
    novo.innerHTML = '';
    preparo.innerHTML = '';
    pronto.innerHTML = '';

    [novo, preparo, pronto].forEach(menu => {
        menu.classList.remove('option-active');
    });

    pedidos.forEach(pedido => {
    
        switch (pedido.status) {
            case "1":
                count_novo++;
                break;
            case "2":
                count_preparo++;
                break;
            case "3":
                count_pronto++;
                break;
        } 
    });

    //Novo
    var label_novo = document.createElement('span');
    label_novo.textContent = "Novos";
    novo.appendChild(label_novo);
    var contador_novo = document.createElement('span');
    contador_novo.textContent = count_novo;
    contador_novo.classList.add('circle-count');
    novo.appendChild(contador_novo);

    //Preparo
    var label_preparo = document.createElement('span');
    label_preparo.textContent = "Preparo";
    preparo.appendChild(label_preparo);
    var contador_preparo = document.createElement('span');
    contador_preparo.textContent = count_preparo;
    contador_preparo.classList.add('circle-count');
    preparo.appendChild(contador_preparo);

    //Pronto
    var label_pronto = document.createElement('span');
    label_pronto.textContent = "Pronto";
    pronto.appendChild(label_pronto);
    var contador_pronto = document.createElement('span');
    contador_pronto.textContent = count_pronto;
    contador_pronto.classList.add('circle-count');
    pronto.appendChild(contador_pronto);

    
    
    if (page == "novo") {
        contador_novo.classList.add("circle-active");
        novo.classList.add("option-active");
    } else if (page == "preparo") {
        contador_preparo.classList.add("circle-active");
        preparo.classList.add("option-active");
    } else if (page == "pronto") {
        contador_pronto.classList.add("circle-active");
        pronto.classList.add("option-active");
    }

    filterPedidos();

}

function preencherSelect(tipoCardapio) {
    const select = document.getElementById('serach-categoria');
    select.innerHTML = '';

    tipoCardapio.forEach(tipo => {
        let option = document.createElement('option');
        option.value = tipo.idCategoria;
        option.textContent = tipo.descricaoCategoria;

        select.appendChild(option);
    });

    let option = document.createElement('option');
    option.value = -1;
    option.textContent = 'Todas as categorias';
    option.selected = true;
    
    select.appendChild(option);
}



async function fetchData() {
    try {
        const response = await fetch('/pedidos/getPedidosClientes');
        const data = await response.json();
        const categorias = data["categorias"];
        const mesa = data["mesa"];

        pedidos = data["pedidos"];

        const urlParams = new URLSearchParams(window.location.search);
        const page = urlParams.get('page');

        if (page) {
            renderMenu(page);
        } else {
            renderMenu("novo");
        }
        
        preencherSelect(categorias);
        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    fetchData();

    
    document.getElementById('serach-categoria').addEventListener('change', filterPedidos);
    document.getElementById('serach-mesas').addEventListener('change', filterPedidos);
    document.getElementById('search-pedidos').addEventListener('input', filterPedidos);

});