from flask import render_template, redirect, request, flash, jsonify
from  app import app
from app.models.tables import Mesa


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