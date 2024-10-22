from flask import render_template, redirect, request, flash, make_response
from  app import app, db
from app.models.tables import Cliente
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
    
    #Salvar token na sessão do usuário
    payload_data = {
                        "sub": "ComApp",
                        "name": nome,
                        "email": email,
                        "telefone": telefone,
                        "idMesa": idMesa
                    }
                    
    token = encodeLogin(payload_data)
    expiration_time = datetime.now() + timedelta(hours=24)
    
    
    
    # Criar a resposta com o redirecionamento e definir o cookie
    response = make_response(redirect("/"))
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
        
    return redirect('index.html')

