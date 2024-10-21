from flask import render_template, redirect, request, flash
from  app import app, db
from app.models.tables import Cliente


@app.route("/cadastrarCliente", methods=['POST'])
def cadastrarCliente():
    nome = request.form.get('nomeCliente')
    email = request.form.get('emailCliente')
    telefone = request.form.get('telefoneCliente')
    idMesa = request.form.get('idMesa')
    
    new_cliente = Cliente(nome=nome, email=email, telefone=telefone, idMesa=idMesa)
    
    db.session.add(new_cliente)
    db.session.commit()
    
    flash(f'Usuário {nome} criado com sucesso! a mesa {idMesa}', 'success')
    return redirect('/users')

@app.route("/cadastro_cliente")
def list_cliente():
    users = Cliente.query.all()
    for user in users:
        print(f"Nome: {user.nome}, email: {user.email}, Telefone: {user.telefone}, idMesa: {user.idMesa}")
    return render_template('cadastro_cliente.html')

