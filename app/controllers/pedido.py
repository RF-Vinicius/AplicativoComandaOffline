from flask import render_template, redirect, request, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, PedidoItem, CardapioOpcao, CardapioTipo
from app.util.token_provider import decodeLogin
from datetime import datetime, timedelta


@app.route("/addPedidoCliente", methods=['POST'])
def addPedidoCliente():
    
    token = request.cookies.get('cliente-token')
    
    if not token:
        return jsonify({"error": "Token não encontrado"}), 401
    
    try:
        data = decodeLogin(token)
        idOpcao = request.form.get('idOpcao')
        quantidadePedido = request.form.get('quantidadePedido')
        observacaoPedido = request.form.get('observacaoPedido')
        
        new_pedido = PedidoItem(
            idCliente=data['idCliente'],
            idOpcao=idOpcao,
            quantidadePedido=quantidadePedido,
            observacaoPedido=observacaoPedido,
            idComanda=data['idComanda'],
            idGarcon=0,
            data=datetime.now(),
            status=1,
        )
        
        db.session.add(new_pedido)
        db.session.commit()    

        return make_response(redirect("pedidos"))
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/pedidos/getPedidos")
def getPedidos():
    token = request.cookies.get('cliente-token')
    if not token:
        return jsonify({"error": "Token não encontrado"}), 401

    try:
        data = decodeLogin(token)
        idComanda = data['idComanda']
        
        # Consulta corrigida
        pedidos = (
            db.session.query(
                CardapioOpcao.id.label("idOpcao"),
                CardapioOpcao.descricao.label("descricao"),
                CardapioOpcao.observacao.label("observacao"),
                CardapioOpcao.preco.label("preco"),
                CardapioOpcao.pathImg.label("pathImg"),
                PedidoItem.quantidadePedido.label("quantidadePedido"),
                PedidoItem.id.label("idPedido"),
                PedidoItem.idCliente.label("idCliente"),
                PedidoItem.observacaoPedido.label("observacaoPedido"),
                PedidoItem.data.label("data"),
                PedidoItem.dataEntrega.label("dataEntrega"),
                PedidoItem.status.label("status"),
                CardapioTipo.descricao.label("descricaoCategoria"),
                CardapioTipo.id.label("idCategoria"),
                Cliente.nome.label("nomeCliente"),
            )
            .outerjoin(CardapioOpcao, CardapioOpcao.id == PedidoItem.idOpcao)
            .outerjoin(Cliente, Cliente.id == PedidoItem.idCliente)
            .outerjoin(CardapioTipo, CardapioTipo.id == CardapioOpcao.idTipo)
            .filter(PedidoItem.idComanda == idComanda)  # Filtrar pela comanda do cliente
            .all()
        )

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
                "pathImg": pedido.pathImg,
                "data": pedido.data,
                "dataEntrega": pedido.dataEntrega,
                "status": pedido.status,
                "descricaoCategoria": pedido.descricaoCategoria,
                "idCategoria": pedido.idCategoria,
                "nomeCliente": pedido.nomeCliente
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
            "idComanda": idComanda
        }
        return jsonify(listRetorno)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
