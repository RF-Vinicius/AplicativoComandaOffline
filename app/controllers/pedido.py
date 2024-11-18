from flask import render_template, redirect, request, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, PedidoItem
from app.util.token_provider import decodeLogin
from datetime import datetime, timedelta


@app.route("/addPedidoCliente", methods=['POST'])
def addPedidoCliente():
    #Pegar valores do token de autenticação
    token = request.cookies.get('cliente-token')
    data = decodeLogin(token)
    x = data['idCliente']
    y = data['idComanda']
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

@app.route("/pedidos/getPedidos")
def getPedidos():
    token = request.cookies.get('cliente-token')
    data = decodeLogin(token)
    idComanda = data['idComanda']
    
    pedidos = PedidoItem.query.filter_by(idComanda=idComanda).all()
    
    listPedidos = []
    """_summary_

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
    """
    for pedido in pedidos:
        listPedidos.append({
            "idPedido": pedido.id,
            "idCliente": pedido.idCliente,
            "idOpcao": pedido.idOpcao,
            "quantidadePedido": pedido.quantidadePedido,
            "observacaoPedido": pedido.observacaoPedido,
            "idComanda": pedido.idComanda,
            "idGarcon": pedido.idGarcon,
            "data": pedido.data,
            "status": pedido.status
        })
    
    return jsonify(listPedidos)