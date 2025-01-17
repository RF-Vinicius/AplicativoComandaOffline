var listMesas = [];



function renderMesas(listMesasFilter = listMesas) {
    const container = document.getElementById('list-mesa-container');
    container.innerHTML = '';
    var listMesasRow = [];
    var length = 0;

    listMesasFilter.forEach(mesa => {
        length++;
        listMesasRow.push(mesa);

        if (listMesasRow.length > 1 || listMesasFilter.length === length) {

            var containerMesa = document.createElement('div');
            containerMesa.innerHTML = '';
            containerMesa.className = 'container-mesa-row';

            listMesasRow.forEach(mesa => {
                const mesaHTML = `
                    <a class="mesa" href="/interno/mesa/${mesa.numero}">
                        <h4>${mesa.numero}</h4>
                    </a>
                `;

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

    
    //document.getElementById('serach-categoria').addEventListener('change', filterPedidos);
    //document.getElementById('serach-mesas').addEventListener('change', filterPedidos);
    //document.getElementById('search-pedidos').addEventListener('input', filterPedidos);

});