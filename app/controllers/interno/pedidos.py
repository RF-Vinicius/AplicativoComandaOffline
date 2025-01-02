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

        df_status = pd.DataFrame(pedidos).groupby("status").size().reset_index(name="count")
        
        # Construção da lista de pedidos
        listPedidos = []
        listCategoria = []
        listStatus = []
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

            
            if not any(status["status"] == pedido.status for status in listStatus):
                listStatus.append(
                    {
                        "status": pedido.status
                    }
            
            
    )
        
        listRetorno = {
            "pedidos": listPedidos,
            "categorias": listCategoria,
            "status": listStatus,
            "quantidadeStatus": df_status.values.tolist()
        }
        return jsonify(listRetorno)
    except Exception as e:
        return jsonify({"error": str(e)}), 500