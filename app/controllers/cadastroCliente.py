from flask import render_template, redirect, request, flash, make_response
from  app import app, db
from app.models.tables import Cliente, Comanda, Mesa
from app.util.token_provider import encodeLogin, verificar_token
from datetime import datetime, timedelta


@app.route("/cadastrarCliente", methods=['POST'])
def cadastrarCliente():
    
    #Cadastrar o cliente
    nome = request.form.get('nomeCliente')
    email = request.form.get('emailCliente')
    telefone = request.form.get('telefoneCliente')
    idMesa = request.form.get('idMesa')
    
    new_cliente = Cliente(nome=nome, email=email, telefone=telefone, idMesa=idMesa)
    db.session.add(new_cliente)
    db.session.commit()
    
    
    new_comanda = Comanda(idCliente=new_cliente.id, mesa=idMesa, data=datetime.now(), status="1")
    db.session.add(new_comanda)
    db.session.commit()
    
    #update no status da Mesa
    update_mesa = Mesa.query.filter_by(id=idMesa).first()
    update_mesa.status = 2
    db.session.commit()
    
    payload_data = {
                        "sub": "ComApp",
                        "name": nome,
                        "email": email,
                        "telefone": telefone,
                        "idMesa": idMesa,
                        "idCliente": new_cliente.id,
                        "idComanda": new_comanda.id
                    }
                    
    token = encodeLogin(payload_data)
    expiration_time = datetime.now() + timedelta(hours=24)
    
    
    
    # Criar a resposta com o redirecionamento e definir o cookie
    response = make_response(redirect("index"))
    response.set_cookie('cliente-token', token, expires=expiration_time, httponly=True, samesite='Lax')

    return response

@app.route("/cadastro_cliente")
def list_cliente():
    token = request.cookies.get('cliente-token')
    if not verificar_token(token):
        return render_template('cadastro_cliente.html')
    users = Cliente.query.all()
    for user in users:
        print(f"Nome: {user.nome}, email: {user.email}, Telefone: {user.telefone}, idMesa: {user.idMesa}")
        
    return redirect('index')

