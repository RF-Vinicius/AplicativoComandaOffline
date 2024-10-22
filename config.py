import os

# Chave secreta para sessões e segurança
SECRET_KEY = os.urandom(24)  # Isso gera uma chave aleatória a cada execução
SQLALCHEMY_DATABASE_URI = 'sqlite:///storage.db'
DEBUG = True
MY_SECRET = "e0009c45e5cfac75d852788d3fccc9dc972709c4318353a477c05bc191050ab9"
ALGORITHM = 'HS256'