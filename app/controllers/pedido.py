from flask import render_template, redirect, request, flash, make_response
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
    
    print(f"pedido = idcliente: {new_pedido.idCliente}, idOpcao: {new_pedido.idOpcao}, quantidadePedido: {new_pedido.quantidadePedido}, observacaoPedido: {new_pedido.observacaoPedido}, idComanda: {new_pedido.idComanda}, idGarcon: {new_pedido.idGarcon}, data: {new_pedido.data}, status: {new_pedido.status}")
    

    return make_response(redirect("index"))