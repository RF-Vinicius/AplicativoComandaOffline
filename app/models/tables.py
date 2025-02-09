from app import db

class User(db.Model):
    __tablename__ = "users"
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String, unique=True)
    password = db.Column(db.String)
    name = db.Column(db.String)
    email = db.Column(db.String, unique=True)
    idPerfil = db.Column(db.Integer, db.ForeignKey('perfil.id', name='fk_user_perfil'))
    
    def __init__(self, username, password, name, email, idPerfil):
        self.username = username
        self.password = password
        self.name = name
        self.email = email
        self.idPerfil = idPerfil
            
    def __repr__(self):
        return "<User %r>" % self.username



class UserPerfil(db.Model):
    __tablename__ = "perfil"
    
    id = db.Column(db.Integer, primary_key=True)
    listPermissoes = db.Column(db.String)
    descricao = db.Column(db.String)
    
    def __init__(self, descricao, listPermissoes):
        self.descricao = descricao
        self.listPermissoes = listPermissoes
    
    def __repr__(self):
        return "<Perfil %r>" % self.descricao


class Cliente(db.Model):
    __tablename__ = "cliente"
    
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String)
    email = db.Column(db.String)
    telefone = db.Column(db.String)
    idMesa = db.Column(db.Integer)
    
    def __init__(self, nome, email, telefone, idMesa):
        self.nome = nome
        self.email = email
        self.telefone = telefone
        self.idMesa = idMesa
    
    def __repr__(self):
        return "<Cliente %r>" % self.nome


class CardapioTipo(db.Model):
    __tablename__ = "cardapiotipo"
    
    id = db.Column(db.Integer, primary_key=True)
    descricao = db.Column(db.String)
    pathImg = db.Column(db.String)
    
    def __init__(self, descricao, pathImg):
        self.descricao = descricao
        self.pathImg = pathImg
        

class CardapioOpcao(db.Model):
    __tablename__ = "cardapioopcao"
    
    id = db.Column(db.Integer, primary_key=True)
    descricao = db.Column(db.String)
    observacao = db.Column(db.String)
    ingredientes = db.Column(db.String)
    preco = db.Column(db.Float)
    pathImg = db.Column(db.String)
    idTipo = db.Column(db.Integer, db.ForeignKey('cardapiotipo.id'))
    disponivel = db.Column(db.Boolean)
    avaliacao = db.Column(db.Integer)
    
    def __init__(self, descricao, observacao, ingredientes, preco, pathImg, idTipo, disponivel, avaliacao):
        self.descricao = descricao
        self.observacao = observacao
        self.ingredientes = ingredientes
        self.preco = preco
        self.pathImg = pathImg
        self.idTipo = idTipo
        self.disponivel = disponivel
        self.avaliacao = avaliacao
    
    
    def __repr__(self):
        return "<CardapioOpcao %r>" % self.descricao
    

class PedidoItem(db.Model):
    __tablename__ = "pedidoItem"
    
    id = db.Column(db.Integer, primary_key=True)
    idCliente = db.Column(db.Integer, db.ForeignKey('cliente.id', name='fk_pedidoitem_cliente'))
    idOpcao = db.Column(db.Integer, db.ForeignKey('cardapioopcao.id', name='fk_pedidoitem_opcao'))
    quantidadePedido = db.Column(db.Integer)
    observacaoPedido = db.Column(db.String)
    idComanda = db.Column(db.Integer, db.ForeignKey('comanda.id', name='fk_pedidoitem_comanda'))
    idGarcon = db.Column(db.Integer)
    data = db.Column(db.DateTime)
    status = db.Column(db.String)
    dataEntrega = db.Column(db.DateTime)
    avaliacao = db.Column(db.Integer)
    
    def __init__(self, idCliente, idOpcao, quantidadePedido, observacaoPedido,  idComanda, idGarcon, data, status):
        self.idCliente = idCliente
        self.idOpcao = idOpcao
        self.quantidadePedido = quantidadePedido
        self.observacaoPedido = observacaoPedido
        self.idComanda = idComanda
        self.idGarcon = idGarcon
        self.data = data
        self.status = status
        self.dataEntrega = None
        self.avaliacao = None
    
    def __repr__(self):
        return "<Pedido %r>" % self.id


class Comanda(db.Model):
    __tablename__ = "comanda"
    
    id = db.Column(db.Integer, primary_key=True)
    idCliente = db.Column(db.Integer, db.ForeignKey('cliente.id', name='fk_comanda_cliente'))
    mesa = db.Column(db.Integer, db.ForeignKey('cliente.idMesa', name='fk_comanda_mesa'))
    data = db.Column(db.DateTime)
    status = db.Column(db.String)
    
    def __init__(self, idCliente, mesa, data, status):
        self.idCliente = idCliente
        self.mesa = mesa
        self.data = data
        self.status = status

    


class Mesa(db.Model):
    __tablename__ = "mesa"
    
    id = db.Column(db.Integer, primary_key=True)
    numero = db.Column(db.Integer)
    status = db.Column(db.String)
    
    def __init__(self, numero, status):
        self.numero = numero
        self.status = status
    
    def __repr__(self):
        return "<Mesa %r>" % self.numero