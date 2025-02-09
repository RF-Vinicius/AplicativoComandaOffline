from flask import render_template, redirect, request, flash, jsonify
from collections import defaultdict
from  app import app, db
from app.models.tables import Mesa, Comanda, PedidoItem, CardapioOpcao, Cliente


@app.route("/interno/mesas")
def mesas():
    return render_template('interno/mesas.html')


@app.route("/interno/getMesas")
def getMesas():
    
    try:
        
        mesas = Mesa.query.all()
        listMesas = []
        for mesa in mesas:
            listMesas.append({
                "id": mesa.id,
                "numero": mesa.numero,
                "status": mesa.status
            })
    
        return jsonify(listMesas)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/interno/mesa/<int:idMesa>")
def comandasByMesa(idMesa):
    return render_template('interno/comandas.html', idMesa=idMesa)

@app.route("/getComandaById/<int:idMesa>")
def getComandaById(idMesa):
    
    listClientesByComanda = defaultdict(lambda: {
        "idCliente": None,
        "nomeCliente": None,
        "emailCliente": None,
        "totalAPagar": 0.0,
        "mesa": None,
        "dataAbertura": None,
        "status": None
    })

    try:
        comandas = (
            db.session.query(
                CardapioOpcao.preco.label("preco"),
                PedidoItem.quantidadePedido.label("quantidadePedido"),
                PedidoItem.idCliente.label("idCliente"),
                PedidoItem.status.label("status"),
                Cliente.nome.label("nomeCliente"),
                Cliente.email.label("emailCliente"),
                Cliente.id.label("idCliente"),
                Comanda.id.label("idComanda"),
                Comanda.mesa.label("idMesa"),
                Comanda.data.label("dataAbertura"),
                Comanda.status.label("statusComanda"),
                Mesa.numero.label("mesa")
            )
            .outerjoin(CardapioOpcao, CardapioOpcao.id == PedidoItem.idOpcao)
            .outerjoin(Cliente, Cliente.id == PedidoItem.idCliente)
            .outerjoin(Comanda, Comanda.idCliente == Cliente.id)
            .outerjoin(Mesa, Mesa.id == Comanda.mesa)
            .filter(Mesa.id == idMesa)
            .all()
        )
    
        if not comandas:
            return jsonify({"error": "Nenhuma comanda encontrada"}), 404
        
        for comanda in comandas:
            id_cliente = comanda.idCliente
        
            if id_cliente is None:
                continue  
            
            if id_cliente not in listClientesByComanda:
                
                listClientesByComanda[id_cliente] = {
                    "idCliente": id_cliente,
                    "nomeCliente": comanda.nomeCliente,
                    "emailCliente": comanda.emailCliente,
                    "totalAPagar": 0.0,  
                    "mesa": comanda.mesa,
                    "dataAbertura": comanda.dataAbertura,
                    "status": comanda.statusComanda,
                }


            listClientesByComanda[id_cliente]["totalAPagar"] += (comanda.preco * comanda.quantidadePedido)

        
        return jsonify(list(listClientesByComanda.values()))

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    