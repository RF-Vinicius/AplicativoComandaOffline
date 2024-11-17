var preco = 0.0;
var idOpcao = 0;

function renderImagem(pathImg, descricao) {
    const img_opcao = document.getElementById('img-opcao');
    const img = document.createElement('img');
    img.src = "/static/imagensCardapio/" + pathImg;
    img.alt = descricao;
    img_opcao.appendChild(img);
}

function renderDescricao(descricao, preco, observacao) {
    const descricao_opcao = document.getElementById('descricao-opcao');
    const h4 = document.createElement('h4');
    h4.textContent = descricao;
    const h5 = document.createElement('h5');
    h5.textContent = "R$ " + preco.toFixed(2);
    const p = document.createElement('p');
    p.textContent = observacao || '';
    descricao_opcao.appendChild(h4);
    descricao_opcao.appendChild(h5);
    descricao_opcao.appendChild(p);
}

function renderBotaoAdd(preco)  {
    const btn = document.getElementById('adicionar-pedido');
    btn.innerHTML = '';
    const quantidade = document.getElementById('quantidade').textContent;
    const h5 = document.createElement('h5');


    //Atribuicao valor no form
    const quantidadeForm = document.getElementById('quantidadePedido');
    quantidadeForm.value = parseInt(quantidade);

    const idOpcaoForm = document.getElementById('idOpcao');
    idOpcaoForm.value = idOpcao;


    //Montar botão
    let total = parseFloat(preco) * parseInt(quantidade);
    h5.textContent = "Pedir R$ " + total.toFixed(2);
    btn.appendChild(h5);
}

function setObservacao() {
    const observacaoForm = document.getElementById('observacaoPedido');
    observacaoForm.value = document.getElementById('input-observacao').value;
}


function changeQuantidade(op) {
    const quantidade = document.getElementById('quantidade');
    let valor = parseInt(quantidade.textContent);
    if (op === '+') {
        valor++;
    } else if (op === '-' && valor > 1) {
        valor--;
    }

    quantidade.textContent = valor;
    renderBotaoAdd(preco);
}




async function fetchOpcao() {
    try {
        // Pega da url o id da opção
        const urlParams = new URLSearchParams(window.location.search);
        idOpcao = urlParams.get('idOpcao');

        // Faz a requisição para a rota Flask que retorna o JSON
        const response = await fetch(`/getOpcao/${idOpcao}`);
        const data = await response.json();

        preco = data.preco;

        renderImagem(data.pathImg, data.descricao);
        renderDescricao(data.descricao, data.preco, data.observacao);

        // Chama a função para criar a lista com os dados recebidos
        fetchMaisPedidos("produtos-similares", data.idTipo);
        renderBotaoAdd(data.preco);

    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}


document.addEventListener('DOMContentLoaded', () => {

    fetchOpcao();

    document.getElementById('input-observacao').addEventListener('input', setObservacao);
});