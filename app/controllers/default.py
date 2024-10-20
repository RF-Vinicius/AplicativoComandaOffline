from flask import render_template, redirect, request, flash
from  app import app


@app.route("/<user>")
@app.route("/", defaults={"user":None})
def login2(user):
    return render_template('login.html',
                           user=user)


@app.route("/loginTeste", methods=['POST'])
def login():
    nome = request.form.get('nome')
    senha = request.form.get('senha')
    print(senha)
    print(nome)
    
    return redirect('/')


@app.route("/testebootstrap")
def testebootstrap():
    return render_template('testebootstrap.html')

@app.route("/index")
def index():
    return render_template('index.html')
    