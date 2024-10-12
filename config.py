import os

# Chave secreta para sessões e segurança
SECRET_KEY = os.urandom(24)  # Isso gera uma chave aleatória a cada execução
SQLALCHEMY_DATABASE_URI = 'sqlite:///storage.db'
DEBUG = True