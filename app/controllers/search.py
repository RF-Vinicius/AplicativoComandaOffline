from flask import render_template, redirect, request, flash, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, Mesa, CardapioOpcao, CardapioTipo
from app.controllers.categoria import getCategoriaOpcao
from app.util.token_provider import decodeLogin, verificar_token
from datetime import datetime, timedelta



@app.route("/search")
def search():
    
    token = request.cookies.get('cliente-token')
    idTipo = request.args.get('idTipo')
    
    if verificar_token(token):
        try:
            if idTipo:
                
                x = getCategoriaOpcao(idTipo)
                print(x)
            return render_template('search.html')
        
        except:
            print("Token inválido")
    return redirect('cadastro_cliente')
     