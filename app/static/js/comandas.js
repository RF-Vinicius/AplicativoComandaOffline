var listComandas = [];

function filterComandas(tipo = null) {
    const termoBusca = document.getElementById('search-comandas').value.toLowerCase();
    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');
    const status = page === 'abertas' ? 1 : 2;

    
    const listComandasFilter = listComandas.filter(comanda => {

        const correspondeBusca = termoBusca === '' || String(comanda.emailCliente).toLowerCase().includes(termoBusca);
        //const correspondeStatus = String(comanda.status) == String(status);

        return  correspondeBusca ;
    });

    
    
    renderComandas(listComandasFilter);
}


function renderComandas(listComandasFilter = listComandas, status=1) {

    const listComanda = document.getElementById('list-comanda-container');
    listComanda.innerHTML = '';

    if (listComandasFilter.length === 0) {
        listComanda.innerHTML = `
                <div class="container-empty-comandas">
                    <img src="/static/img/empty.png" alt="Caixa vazia">
                    <h2>Nenhum pedido encontrado!</h2>
                </div>
            `;
        return;
    }
    
    listComandasFilter.forEach(comanda => {
        const comandaElement = document.createElement('div');
        comandaElement.classList.add('comanda');

        if (comanda.status == status) {

        }

        comandaElement.innerHTML = `
            <div class="comanda-item">
                <div class="comanda-info">
                    <h3>${comanda.nomeCliente}</h3>
                    <H4>${comanda.emailCliente}</H4>
                    <H4>${comanda.totalAPagar}</H4>
                    <H4>Comanda: ${comanda.emailCliente}</H4>

                </div>
                <div class="comanda-mesa">
                    <span>${comanda.mesa}</span>
                </div>
            </div>
        `;
        listComanda.appendChild(comandaElement);
    });
}


function renderMenu(page) {

    setUrlParam('page', page);

    const abertas = document.getElementById('menu-abertas');
    const pagas = document.getElementById('menu-pagas');

    let count_abertas = 0;
    let count_pagas = 0;
    
    abertas.innerHTML = '';
    pagas.innerHTML = '';

    [abertas, pagas].forEach(menu => {
        menu.classList.remove('option-active');
    });

    listComandas.forEach(comanda => {
    
        switch (comanda.status) {
            case "1":
                count_abertas++;
                break;
            case "2":
                count_pagas++;
                break;
        } 
    });


    //abertas
    var label_abertas = document.createElement('span');
    label_abertas.textContent = "Abertas";
    abertas.appendChild(label_abertas);
    var contador_abertas = document.createElement('span');
    contador_abertas.textContent = count_abertas;
    contador_abertas.classList.add('circle-count');
    abertas.appendChild(contador_abertas);

    //pagas
    var label_pagas = document.createElement('span');
    label_pagas.textContent = "pagas";
    pagas.appendChild(label_pagas);
    var contador_pagas = document.createElement('span');
    contador_pagas.textContent = count_pagas;
    contador_pagas.classList.add('circle-count');
    pagas.appendChild(contador_pagas);

    
    
    if (page == "abertas") {
        contador_abertas.classList.add("circle-active");
        abertas.classList.add("option-active");
    } else if (page == "pagas") {
        contador_pagas.classList.add("circle-active");
        pagas.classList.add("option-active");
    }

    filterComandas();

}


async function fetchData() {
    try {
        const path = window.location.pathname;
        const idMesaDaURL = path.split('/').pop();
    
        const response = await fetch(`/getComandaById/${idMesaDaURL}`);
        const data = await response.json();
        listComandas = data;
        console.log(listComandas);

        filterComandas(listComandas);
        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    fetchData();

    
    document.getElementById('search-comandas').addEventListener('input', filterComandas);

});