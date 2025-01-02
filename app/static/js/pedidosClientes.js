


function renderMenu(page) {
    const novo = document.getElementById('menu-novos');
    const preparo = document.getElementById('menu-preparo');
    const pronto = document.getElementById('menu-pronto');

    //Continuar daqui a criação do menu

}


async function fetchData() {
    try {
        const response = await fetch('/pedidos/getPedidosClientes');
        const data = await response.json();
        const categorias = data["categorias"];
        const statusPedidos = data["status"];
        const idComanda = data["idComanda"];
        const quantidadeStatus = data["quantidadeStatus"];

        pedidos = data["pedidos"];


        console.log(pedidos);
        console.log(categorias);
        console.log(statusPedidos);
        console.log(idComanda);
        console.log(quantidadeStatus); 

        
    } catch (error) {
        console.error('Erro ao buscar as opções:', error);
    }
}

// Exemplo de uso: Chamar a função quando a página é carregada
document.addEventListener("DOMContentLoaded", () => {
    fetchData();

    //document.getElementById('select-categoria').addEventListener('change', filterPedidos);
    //document.getElementById('select-status').addEventListener('change', filterPedidos);
});
