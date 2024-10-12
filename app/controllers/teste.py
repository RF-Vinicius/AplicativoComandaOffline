from flask import render_template, redirect, request, flash
from  app import app


@app.route('/teste', defaults={'name': None})
@app.route('/teste/<name>', methods=['GET'])
def teste(name):
    valores = ['Ana', 'Beatriz', 'Camila', 'anabeatriz']
    valores2 = ['Ana', 'Beatriz', 'Camila', 'anabeatriz', 'Beatriz', 'Camila','Beatriz', 'Camila','Beatriz', 'Camila',]
    
    return render_template('teste.html', valores = valores, valores2=valores2)

