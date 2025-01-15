from flask import render_template, redirect, request, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, PedidoItem, CardapioOpcao, CardapioTipo, Comanda, Mesa
from app.util.token_provider import decodeLogin
from datetime import datetime, timedelta
import pandas as pd


# Rota para a página interna de pedidos
@app.route("/interno/pedidosClientes")
def pedidos_internos():
    return render_template("interno/pedidosClientes.html")


@app.route("/pedidos/getPedidosClientes")
def getPedidosClientes():
    token = request.cookies.get('cliente-token')
    if not token:
        return jsonify({"error": "Token não encontrado"}), 401

    try:
        data = decodeLogin(token)
        
        
        pedidos = (
            db.session.query(
                CardapioOpcao.id.label("idOpcao"),
                CardapioOpcao.descricao.label("descricao"),
                CardapioOpcao.observacao.label("observacao"),
                CardapioOpcao.preco.label("preco"),
                PedidoItem.quantidadePedido.label("quantidadePedido"),
                PedidoItem.id.label("idPedido"),
                PedidoItem.idCliente.label("idCliente"),
                PedidoItem.observacaoPedido.label("observacaoPedido"),
                PedidoItem.dataEntrega.label("dataEntrega"),
                PedidoItem.data.label("data"),
                PedidoItem.status.label("status"),
                CardapioTipo.descricao.label("descricaoCategoria"),
                CardapioTipo.id.label("idCategoria"),
                Cliente.nome.label("nomeCliente"),
                Comanda.id.label("idComanda"),
                Comanda.mesa.label("idMesa"),
                Mesa.numero.label("mesa")
            )
            .outerjoin(CardapioOpcao, CardapioOpcao.id == PedidoItem.idOpcao)
            .outerjoin(Cliente, Cliente.id == PedidoItem.idCliente)
            .outerjoin(CardapioTipo, CardapioTipo.id == CardapioOpcao.idTipo)
            .outerjoin(Comanda, Comanda.id == PedidoItem.idComanda)
            .outerjoin(Mesa, Mesa.id == Comanda.mesa)
            .all()
        )
        
        # Construção da lista de pedidos
        listPedidos = []
        listCategoria = []
        listMesa = []
        for pedido in pedidos:
            listPedidos.append({
                "idPedido": pedido.idPedido,
                "idCliente": pedido.idCliente,
                "idOpcao": pedido.idOpcao,
                "quantidadePedido": pedido.quantidadePedido,
                "observacaoPedido": pedido.observacaoPedido,
                "descricao": pedido.descricao,
                "preco": pedido.preco,
                "data": pedido.data,
                "dataEntrega": pedido.dataEntrega,
                "status": pedido.status,
                "descricaoCategoria": pedido.descricaoCategoria,
                "idCategoria": pedido.idCategoria,
                "nomeCliente": pedido.nomeCliente,
                "idComanda": pedido.idComanda,
                "idMesa": pedido.idMesa,
                "mesa": pedido.mesa
            })
            
            if not any(categoria["descricaoCategoria"] == pedido.descricaoCategoria for categoria in listCategoria):
                listCategoria.append(
                    {
                        "descricaoCategoria": pedido.descricaoCategoria,
                        "idCategoria": pedido.idCategoria
                    }
                )

            
            if not any(mesa["mesa"] == pedido.mesa for mesa in listMesa):
                listMesa.append(
                    {
                        "idMesa": pedido.idMesa,
                        "mesa": pedido.mesa
                    }
            
                )
        
        listRetorno = {
            "pedidos": listPedidos,
            "categorias": listCategoria,
            "mesa": listMesa,
        }
        return jsonify(listRetorno)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    

# Função que altera o status de um pedido
@app.route("/pedidos/updateStatus", methods=["POST"])
def updateStatus():
    try:
        data = request.json
        idPedido = data.get("idPedido")
        status = data.get("novoStatus")

        # Valida os parâmetros recebidos
        if not idPedido or not status:
            return jsonify({"error": "ID do pedido e novo status são obrigatórios."}), 400

        # Busca o pedido no banco de dados
        pedido = PedidoItem.query.filter_by(id=idPedido).first()
        if not pedido:
            return jsonify({"error": "Pedido não encontrado."}), 404

        # Atualiza o status do pedido
        pedido.status = status
        if int(status) == 4:
            pedido.dataEntrega = datetime.now()
        db.session.commit()

        return jsonify({"success": "Pedido alterado com sucesso!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    