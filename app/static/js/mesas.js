var listMesas = [];

function filtrarMesa(tipo = null) {
    const termoBusca = document.getElementById('search-mesa').value.toLowerCase();

    // Filtrando diretamente usando filter()
    const listMesasFilter = listMesas.filter(mesa => {
        return termoBusca === '' || String(mesa.numero).toLowerCase().includes(termoBusca);
    });

    // Renderiza as mesas filtradas corretamente
    renderMesas(listMesasFilter);
}


function renderMesas(listMesasFilter = listMesas) {
    const container = document.getElementById('list-mesa-container');
    container.innerHTML = '';
    var listMesasRow = [];
    var length = 0;

    if (listMesasFilter.length === 0) {
        container.innerHTML = `
            <div class="container-empty-mesa">
                    <img src="/static/img/empty.png" alt="Caixa vazia">
                    <h2>Nenhuma mesa encontrada!</h2>
                </div>
            `;
        return;
    }

    listMesasFilter.forEach(mesa => {
        length++;
        listMesasRow.push(mesa);

        if (listMesasRow.length > 1 || listMesasFilter.length === length) {

            var containerMesa = document.createElement('div');
            containerMesa.innerHTML = '';
            containerMesa.className = 'container-mesa-row';

            listMesasRow.forEach(mesa => {

                if (mesa.status == 1) {
                    var mesaHTML = `
                    <a class="mesa disponivel" href="/interno/mesa/${mesa.numero}">
                        <h4>${mesa.numero}</h4>
                    </a>
                `;
                } else if (mesa.status == 2) {
                    var mesaHTML = `
                    <a class="mesa ocupada" href="/interno/mesa/${mesa.numero}">
                        <h4>${mesa.numero}</h4>
                    </a>
                `;
                }else {
                    var mesaHTML = `
                    <a class="mesa reservada" href="/interno/mesa/${mesa.numero}">
                        <h4>${mesa.numero}</h4>
                    </a>
                `;
                }
                

                containerMesa.innerHTML += mesaHTML;
            })

            listMesasRow = [];
            container.appendChild(containerMesa);
        }

        
    });
}


async function fetchData() {
    try {
        const response = await fetch('/interno/getMesas');
        const data = await response.json();
        listMesas = data;
        console.log(data);

        renderMesas();
        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    fetchData();

    
    document.getElementById('search-mesa').addEventListener('input', filtrarMesa);

});