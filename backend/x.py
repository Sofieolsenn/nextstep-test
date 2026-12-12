from flask import request
import os
import re
import mysql.connector

##############################
def db():
    connection = mysql.connector.connect(
        host=os.environ["DB_HOST"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        database=os.environ["DB_NAME"],
    )
    cursor = connection.cursor(dictionary=True)
    return connection, cursor


############################## full name validation
def validate_user_fullname():
    user_fullname = request.get_json().get("user_fullname", "").strip()
    if len(user_fullname) < 1 or len(user_fullname) > 255:
        raise Exception("Please enter your full name", 400)
    return user_fullname


############################## nickname validation (optional)
def validate_user_nickname():
    user_nickname = request.get_json().get("user_nickname", "").strip()
    if len(user_nickname) > 255:
        raise Exception("Your nickname is too long", 400)
    return user_nickname or None


############################## email validation
def validate_user_email():
    user_email = request.get_json().get("user_email", "").strip()
    if len(user_email) > 100 or not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", user_email):
        raise Exception("Please enter a valid email", 400)
    return user_email


############################## password validation
def validate_user_password():
    user_password = request.get_json().get("user_password", "")
    if len(user_password) < 8 or len(user_password) > 255:
        raise Exception("Your password must be at least 8 characters", 400)
    return user_password


############################## MFA code validation: exactly 6 digits
def validate_mfa_code():
    mfa_code = request.get_json().get("mfa_code", "").strip()
    if not re.match(r"^[0-9]{6}$", mfa_code):
        raise Exception("Please enter the 6-digit code from your app", 400)
    return mfa_code
