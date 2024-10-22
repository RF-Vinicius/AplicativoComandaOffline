import hashlib
import jwt
#from app.util.token_provider import MY_SECRET, ALGORITHM

MY_SECRET = "e0009c45e5cfac75d852788d3fccc9dc972709c4318353a477c05bc191050ab9"
ALGORITHM = 'HS256'


def encodeLogin(payload_data):
    token = jwt.encode(
            payload=payload_data,
            key=MY_SECRET,
            algorithm=ALGORITHM
        )

    return token

def decodeLogin(token):
    try:
        decode = jwt.decode(
            token,
            MY_SECRET,
            algorithms=[ALGORITHM]
        )
        return decode
    except jwt.ExpiredSignatureError:
        print("Token has expired")
        return None
    except jwt.InvalidTokenError:
        print("Invalid token")
        return None

def verificar_token(token):
    if not token:
        return False
    
    decode = decodeLogin(token)
    if decode and 'sub' in decode and decode['sub'] == "ComApp":
        return True
    
    return False
    


if __name__ == "__main__":
    pass