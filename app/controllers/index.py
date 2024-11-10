from flask import render_template, redirect, request, flash, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, Mesa, CardapioOpcao, CardapioTipo
from app.util.token_provider import decodeLogin, verificar_token
from datetime import datetime, timedelta



@app.route("/index")
def index():
    token = request.cookies.get('cliente-token')
    
    if verificar_token(token):
        try:
            dadosCliente = decodeLogin(token)
            idMesa = dadosCliente.get('idMesa')
            
            mesa = Mesa.query.filter_by(id=idMesa).first()
            nomeCliente = dadosCliente.get('name')
            
            
            return render_template('index.html', mesa=mesa, nomeCliente=nomeCliente)
        
        except:
            print("Token inválido")
    return redirect('cadastro_cliente')


if __name__ == "__main__":
    app.run()