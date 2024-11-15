from flask import render_template, redirect, request, flash, make_response, jsonify
from  app import app, db
from app.models.tables import Cliente, Mesa, CardapioOpcao, CardapioTipo
from app.util.token_provider import decodeLogin, verificar_token
from datetime import datetime, timedelta


@app.route("/getCategoriaOpcao/<int:idTipo>")
@app.route("/getCategoriaOpcao/")
def getCategoriaOpcao(idTipo=None):
    # Consulta para buscar as categorias e suas respectivas opções de cardápio
    if idTipo:
        categorias = (
            db.session.query(
                CardapioTipo.id.label("tipo_id"),
                CardapioTipo.descricao.label("tipo_descricao"),
                CardapioTipo.pathImg.label("tipo_pathImg"),
                CardapioOpcao.id.label("opcao_id"),
                CardapioOpcao.descricao.label("opcao_descricao"),
                CardapioOpcao.preco.label("opcao_preco"),
                CardapioOpcao.observacao.label("opcao_observacao"),
                CardapioOpcao.pathImg.label("opcao_pathImg")
            )
            .outerjoin(CardapioOpcao, CardapioOpcao.idTipo == CardapioTipo.id)
            .filter(CardapioTipo.id==idTipo)
            .all()
        )
    else:
        categorias = (
            db.session.query(
                CardapioTipo.id.label("tipo_id"),
                CardapioTipo.descricao.label("tipo_descricao"),
                CardapioTipo.pathImg.label("tipo_pathImg"),
                CardapioOpcao.id.label("opcao_id"),
                CardapioOpcao.descricao.label("opcao_descricao"),
                CardapioOpcao.observacao.label("opcao_observacao"),
                CardapioOpcao.preco.label("opcao_preco"),
                CardapioOpcao.pathImg.label("opcao_pathImg")
            )
            .outerjoin(CardapioOpcao, CardapioOpcao.idTipo == CardapioTipo.id)
            .all()
        )
        

    # Dicionário para organizar os dados por categoria
    data = {"Categorias": []}
    categorias_dict = {}

    # Processa o resultado da consulta
    for row in categorias:
        tipo_id = row.tipo_id

        # Verifica se a categoria já foi adicionada
        if tipo_id not in categorias_dict:
            # Adiciona uma nova categoria com uma lista de opções vazia
            categoria = {
                "id": tipo_id,
                "descricao": row.tipo_descricao,
                "pathImg": row.tipo_pathImg,
                "categoriaOpcao": []
            }
            categorias_dict[tipo_id] = categoria
            data["Categorias"].append(categoria)

        # Adiciona a opção dentro da categoria correspondente
        if row.opcao_id is not None:  # Verifica se existe uma opção associada
            opcao = {
                "id": row.opcao_id,
                "descricao": row.opcao_descricao,
                "observacao": row.opcao_observacao,
                "preco": row.opcao_preco,
                "pathImg": row.opcao_pathImg
            }
            categorias_dict[tipo_id]["categoriaOpcao"].append(opcao)

    return jsonify(data)



@app.route("/getTipoCardapio")
def getTipoCardapio():
    tipos = CardapioTipo.query.all()

    listTipos = []
    
    for tipo in tipos:
        listTipos.append({
            "id": tipo.id,
            "descricao": tipo.descricao,
            "pathImg": tipo.pathImg
        })
    
    return jsonify(listTipos)