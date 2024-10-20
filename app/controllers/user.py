from flask import render_template, request, redirect, url_for, flash
from app import app, db
from app.models.tables import User

# Exibir todos os usuários (Read)
@app.route("/users", methods=["GET"])
def list_users():
    users = User.query.all()
    return render_template("users.html", users=users)

# Exibir formulário para criação de novo usuário (Create - GET)
@app.route("/users/new", methods=["GET"])
def new_user():
    return render_template("new_user.html")

# Criar um novo usuário (Create - POST)
@app.route("/users/create", methods=["POST"])
def create_user():
    username = request.form['username']
    password = request.form['password']
    name = request.form['name']
    email = request.form['email']
    idPerfil = request.form['idPerfil']
        
    new_user = User(username=username, password=password, name=name, email=email, idPerfil=idPerfil)
    db.session.add(new_user)
    db.session.commit()
    
    flash(f'Usuário {name} criado com sucesso!', 'success')
    return redirect(url_for('list_users'))

# Exibir formulário para editar um usuário (Update - GET)
@app.route("/users/edit/<int:id>", methods=["GET"])
def edit_user(id):
    user = User.query.get(id)
    return render_template("edit_user.html", user=user)

# Atualizar usuário (Update - POST)
@app.route("/users/update/<int:id>", methods=["POST"])
def update_user(id):
    user = User.query.get(id)
    user.username = request.form['username']
    user.password = request.form['password']
    user.name = request.form['name']
    user.email = request.form['email']
    
    db.session.commit()
    
    flash(f'Usuário {user.name} atualizado com sucesso!', 'success')
    return redirect(url_for('list_users'))

# Excluir usuário (Delete)
@app.route("/users/delete/<int:id>", methods=["POST"])
def delete_user(id):
    user = User.query.get(id)
    db.session.delete(user)
    db.session.commit()
    
    flash(f'Usuário {user.name} excluído com sucesso!', 'success')
    return redirect(url_for('list_users'))
