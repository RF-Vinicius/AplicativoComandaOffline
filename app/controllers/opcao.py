from flask import render_template, redirect, request, flash, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, Mesa, CardapioOpcao, CardapioTipo
from app.util.token_provider import decodeLogin, verificar_token



@app.route("/opcao")
def opcao():
    token = request.cookies.get('cliente-token')
    
    if verificar_token(token):
        try:
            return render_template('opcao.html')
        
        except:
            print("Token inválido")
    return redirect('cadastro_cliente')


@app.route("/getOpcao/<int:id>")
def getOpcao(id):
    token = request.cookies.get('cliente-token')
    
    if verificar_token(token):
        try:
            opcao = CardapioOpcao.query.filter_by(id=id).first()
            
            data = {
                "id": opcao.id,
                "descricao": opcao.descricao,
                "preco": opcao.preco,
                "observacao": opcao.observacao,
                "pathImg": opcao.pathImg,
                "idTipo": opcao.idTipo, 
            }
            
            return jsonify(data)
        
        except:
            print("Token inválido")
    return redirect('cadastro_cliente')

if __name__ == "__main__":
    app.run()