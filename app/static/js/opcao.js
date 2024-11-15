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





async function fetchOpcao() {
    try {
        // Pega da url o id da opção
        const urlParams = new URLSearchParams(window.location.search);
        const idOpcao = urlParams.get('idOpcao');
        // Faz a requisição para a rota Flask que retorna o JSON
        const response = await fetch(`/getOpcao/${idOpcao}`);
        const data = await response.json();

        renderImagem(data.pathImg, data.descricao);
        renderDescricao(data.descricao, data.preco, data.observacao);

        // Chama a função para criar a lista com os dados recebidos
        fetchMaisPedidos("produtos-similares", data.idTipo);

    } catch (error) {
        console.error('Erro ao buscar os tipos de cardápio:', error);
    }
}


document.addEventListener('DOMContentLoaded', () => {

    fetchOpcao();
});