// Função para buscar e renderizar os pedidos
async function renderPedidos() {
    try {
        // Fazendo a requisição ao endpoint
        const response = await fetch(`/pedidos/getPedidos`);

        // Verifica se a requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error("Erro ao buscar pedidos");
        }

        // Convertendo a resposta para JSON
        const pedidos = await response.json();

        // Selecionando o elemento HTML onde os pedidos serão renderizados
        const listaPedidos = document.getElementById("lista-pedidos");

        // Limpando qualquer conteúdo existente
        listaPedidos.innerHTML = "";

        // Criando a listagem de pedidos
        pedidos['pedidos'].forEach(pedido => {
            const pedidoDiv = document.createElement("div");
            pedidoDiv.classList.add("card", "mb-2", "p-2");

            // Adicionando os detalhes do pedido com os novos campos
            pedidoDiv.innerHTML = `
                <h5 class="card-title">Pedido #${pedido.idPedido}</h5>
                <p><strong>Cliente:</strong> ${pedido.nomeCliente} (ID: ${pedido.idCliente})</p>
                <p><strong>Opção:</strong> ${pedido.descricao}</p>
                <p><strong>Preço:</strong> R$${pedido.preco.toFixed(2)}</p>
                <p><img src="${pedido.pathImg}" alt="${pedido.descricao}" style="max-width: 100px;"/></p>
                <p><strong>Quantidade:</strong> ${pedido.quantidadePedido}</p>
                <p><strong>Observação:</strong> ${pedido.observacaoPedido || "Nenhuma"}</p>
                <p><strong>Garçom:</strong> ${pedido.idGarcon}</p>
                <p><strong>Status:</strong> ${pedido.status}</p>
                <p><strong>Data:</strong> ${new Date(pedido.data).toLocaleString()}</p>
                <p><strong>Data de Entrega:</strong> ${pedido.dataEntrega ? new Date(pedido.dataEntrega).toLocaleString() : "Não entregue"}</p>
                <p><strong>idComanda:</strong> ${pedido.idComanda}</p>
            `;

            // Adicionando o card à lista de pedidos
            listaPedidos.appendChild(pedidoDiv);
        });
    } catch (error) {
        console.error(error);
        document.getElementById("lista-pedidos").innerHTML = `
            <div class="alert alert-danger">Erro ao carregar os pedidos. Tente novamente mais tarde.</div>
        `;
    }
}

// Exemplo de uso: Chamar a função quando a página é carregada
document.addEventListener("DOMContentLoaded", () => {
    renderPedidos();
});
