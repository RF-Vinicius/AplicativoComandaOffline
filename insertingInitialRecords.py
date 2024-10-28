from app import app, db
from app.models.tables import CardapioTipo, CardapioOpcao, Mesa
def insertCardapioTipo():
    cardapioTipo1 = CardapioTipo(descricao="Bebidas", pathImg="cardapioTipo/cerveja-icon.png")
    cardapioTipo2 = CardapioTipo(descricao="Pratos", pathImg="cardapioTipo/comida-icon.png")
    cardapioTipo3 = CardapioTipo(descricao="Sobremesas", pathImg="cardapioTipo/vinho-icon.png")
    cardapioTipo4 = CardapioTipo(descricao="Entradas", pathImg="cardapioTipo/petisco-icon.png")
    
    db.session.add(cardapioTipo1)
    db.session.add(cardapioTipo2)
    db.session.add(cardapioTipo3)
    db.session.add(cardapioTipo4)
    
    db.session.commit()

def insertCardapioOpcao():
    # Bebidas
    op2 = CardapioOpcao(
        descricao="Balde de Heineken",
        observacao="Servido gelado",
        ingredientes="Cerveja Heineken",
        pathImg="cardapioOpcao/balde-heineken.png",
        preco=80.00,
        idTipo=1,
        disponivel=True,
        avaliacao=5
    )
    op3 = CardapioOpcao(
        descricao="Choop",
        observacao="Choop claro",
        ingredientes="Cerveja tipo choop",
        pathImg="cardapioOpcao/choop.png",
        preco=8.00,
        idTipo=1,
        disponivel=True,
        avaliacao=4
    )
    op4 = CardapioOpcao(
        descricao="Coca-Cola 1L",
        observacao="Servida gelada",
        ingredientes="Coca-Cola",
        pathImg="cardapioOpcao/coca-litro.png",
        preco=7.00,
        idTipo=1,
        disponivel=True,
        avaliacao=5
    )
    op5 = CardapioOpcao(
        descricao="Heineken",
        observacao="Servida gelada",
        ingredientes="Cerveja Heineken",
        pathImg="cardapioOpcao/heineken.png",
        preco=12.00,
        idTipo=1,
        disponivel=True,
        avaliacao=5
    )

    # Pratos
    op6 = CardapioOpcao(
        descricao="Batata Frita",
        observacao="Porção média",
        ingredientes="Batata, sal",
        pathImg="cardapioOpcao/batata-frita.png",
        preco=15.00,
        idTipo=2,
        disponivel=True,
        avaliacao=4
    )
    op7 = CardapioOpcao(
        descricao="Cachorro Quente com Queijo",
        observacao="Contém bacon",
        ingredientes="Pão, queijo, molho, bacon",
        pathImg="cardapioOpcao/cachorro-quente-com-queijo.png",
        preco=12.00,
        idTipo=2,
        disponivel=True,
        avaliacao=3
    )
    op8 = CardapioOpcao(
        descricao="Macarronada",
        observacao="Porção grande",
        ingredientes="Macarrão, molho de tomate, queijo",
        pathImg="cardapioOpcao/macarronada.png",
        preco=20.00,
        idTipo=2,
        disponivel=True,
        avaliacao=5
    )
    op9 = CardapioOpcao(
        descricao="Feijão e Carne",
        observacao="Acompanha arroz",
        ingredientes="Feijão, carne, arroz",
        pathImg="cardapioOpcao/feijao-e-carne.png",
        preco=25.00,
        idTipo=2,
        disponivel=True,
        avaliacao=4
    )
    op10 = CardapioOpcao(
        descricao="Pizza Marguerita",
        observacao="Serve até 2 pessoas",
        ingredientes="Massa, molho de tomate, queijo, tomate, manjericão",
        pathImg="cardapioOpcao/pizza-marguerita.png",
        preco=30.00,
        idTipo=2,
        disponivel=True,
        avaliacao=5
    )
    op11 = CardapioOpcao(
        descricao="Pizza Portuguesa",
        observacao="Serve até 2 pessoas",
        ingredientes="Massa, molho de tomate, queijo, presunto, ovo, azeitona",
        pathImg="cardapioOpcao/pizza-portuguesa.png",
        preco=32.00,
        idTipo=2,
        disponivel=True,
        avaliacao=4
    )

    # Sobremesas
    op1 = CardapioOpcao(
        descricao="Açaí",
        observacao="Porção de 300ml",
        ingredientes="Açaí, xarope de guaraná",
        pathImg="cardapioOpcao/acai.png",
        preco=10.00,
        idTipo=3,
        disponivel=True,
        avaliacao=5
    )
    op12 = CardapioOpcao(
        descricao="Café Expresso",
        observacao="50ml",
        ingredientes="Café moído, água",
        pathImg="cardapioOpcao/cafe-expresso.png",
        preco=5.00,
        idTipo=3,
        disponivel=True,
        avaliacao=5
    )

    # Entradas
    op13 = CardapioOpcao(
        descricao="Queijo",
        observacao="Queijo grelhado",
        ingredientes="Queijo coalho",
        pathImg="cardapioOpcao/queijo.png",
        preco=18.00,
        idTipo=4,
        disponivel=True,
        avaliacao=4
    )
    op14 = CardapioOpcao(
        descricao="Tiras de Frango",
        observacao="Acompanha molho especial",
        ingredientes="Frango, tempero",
        pathImg="cardapioOpcao/tiras-de-frango.png",
        preco=15.00,
        idTipo=4,
        disponivel=True,
        avaliacao=5
    )

    # Adicionando as opções ao banco de dados
    db.session.add_all([op1, op2, op3, op4, op5, op6, op7, op8, op9, op10, op11, op12, op13, op14])
    db.session.commit()

def insertMesas():
    mesa01 = Mesa(numero=1, status=1)
    mesa02 = Mesa(numero=2, status=1)
    mesa03 = Mesa(numero=3, status=1)
    mesa04 = Mesa(numero=4, status=1)
    mesa05 = Mesa(numero=5, status=1)
    mesa06 = Mesa(numero=6, status=1)
    mesa07 = Mesa(numero=7, status=1)
    mesa08 = Mesa(numero=8, status=1)
    mesa09 = Mesa(numero=9, status=1)
    mesa10 = Mesa(numero=10, status=1)
    mesa11 = Mesa(numero=11, status=1)
    mesa12 = Mesa(numero=12, status=1)
    mesa13 = Mesa(numero=13, status=1)
    
    db.session.add_all([mesa01, mesa02, mesa03, mesa04, mesa05, mesa06, mesa07, mesa08, mesa09, mesa10, mesa11, mesa12, mesa13])

    db.session.commit()

if __name__ == "__main__":
    with app.app_context():
        insertMesas()
        #print("CardapioTipo inseridos com sucesso!")
        cardapio = CardapioOpcao.query.all()
        for i in cardapio:
            print(i.descricao, i.pathImg, f'id = {i.id}')
        