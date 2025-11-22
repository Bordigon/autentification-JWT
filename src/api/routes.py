
"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from sqlalchemy import select, and_, or_, desc
import bcrypt
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity, decode_token, create_refresh_token
import jwt
import datetime
from flask_cors import CORS


api = Blueprint('api', __name__)
CORS(api)


# RECORDATORIO: los tokens acá NO tienen JWT_KEY, se dejan para el desarrollo final
# el JWT_KEY se debe añadir en app.py, en donde está señalado


# ----------------------------------- /register, registro de usuario
# request body
# {
#   "email":value, str
#   "password":value, str
#   "name":value, str
# }
@api.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get("email")
    name = data.get("name")
    print(email)
    password = str(data.get("password"))
    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "Email already exists"}), 400
    if User.query.filter_by(name=name).first():
        return jsonify(msg="Name already in use"), 400
    salt = bcrypt.gensalt()
    name = str(data.get("name"))
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), salt)

    user = User(email=email, name=name, password=hashed_password.decode(
        'utf-8'), is_active=True, last_day=datetime.datetime.now())
    db.session.add(user)
    db.session.commit()

    return jsonify(user.serialize()), 201


# ---------------------------- maneja caducidad del streak
def streak_revision(user):
    hoy = datetime.datetime.now()
    diff = hoy - user.last_day
    if diff.days > 2:
        user.streak = 0
        db.session.commit()


# ----------------------- /login, Inicio de sesión, devuelve el token, un refresh token y el usuario
# request body
# {
#   "email":value, str
#   "password":value, str
# }
@api.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    user = db.session.execute(select(User).where(
        User.email == email)).scalar()
    if user is None or not bcrypt.checkpw(password.encode('utf-8'), user.password.encode('utf-8')):
        return jsonify({"msg": "Bad username or password"}), 401

    # ---------- crea los access y refresh tokens, recordar que NO tienen JWT_KEY aun
    streak_revision(user)
    access_token = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))
    return jsonify(token=access_token, refresh_token=refresh_token, user=user.serialize()), 200


# -------------------------------- /user/delete elimina el current user
# -------------------------------------- requiere access token
@api.route('/user/delete', methods=['DELETE'])
@jwt_required()
def handle_delete_user():
    user_id = get_jwt_identity()
    user = db.session.execute(select(User).where(User.id == user_id)).scalar()
    if user is None:
        return jsonify(msg="Usuario no válido"), 400
    tasks = db.session.execute(select(Task).where(
        Task.user_id == user_id)).scalars().all()
    for t in tasks:
        db.session.delete(t)
    db.session.delete(user)
    db.session.commit()
    return jsonify(msg="user deleted"), 200


# -------------------------- /refresh token, devuelve un nuevo access token
# --------------------------------------- requiere refresh token
@api.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def handle_refresh_token():
    user_id = get_jwt_identity()
    access_token = create_access_token(identity=str(user_id))
    return jsonify(token=access_token)


# ----------------------------------------- /profile, devuelve info del usuario
# ------------------------------------------- requiere access token
@api.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    current_user_id = get_jwt_identity()
    user = db.session.execute(select(User).where(
        User.id == current_user_id)).scalar()
    if user is None:
        return jsonify({"msg": "User not found"}), 404
    streak_revision(user)
    return jsonify(user.serialize()), 200
