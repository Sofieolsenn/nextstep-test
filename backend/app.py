from flask import Flask, jsonify, request, session
from icecream import ic
from werkzeug.security import generate_password_hash, check_password_hash
import x
import os
import time
import pyotp


app = Flask(__name__)
app.secret_key = os.environ["SECRET_KEY"]
    # app = Here we create the Flask application object and store it in the variable app.
        # This object will be used to define routes and handle requests.
            # That is why we use the @app.route decorator to define the route
    # __name__ = this file's name; Flask uses it to know where the project lives on disk.

##############################
@app.post("/api/signup")
def signup():
    try:
        user_fullname = x.validate_user_fullname()
        user_nickname = x.validate_user_nickname()
        user_email = x.validate_user_email()
        user_password = x.validate_user_password()
        user_hashed_password = generate_password_hash(user_password)

        q = "INSERT into users (user_fullname, user_nickname, user_email, user_password) VALUES (%s, %s, %s, %s)"

        db, cursor = x.db()
        cursor.execute(q, (user_fullname, user_nickname, user_email, user_hashed_password))
        db.commit()
        
        return jsonify({"success": "user created"}), 201

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400
             # Hvis fejlen har en kode med, og koden er 400, kommer den fra min validering. Så sender jeg beskeden videre til brugeren.

        # Duplicate email error
        if "Duplicate entry" in str(ex):
            return jsonify({"error": "This email is already registered"}), 409

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.post("/api/login")
def login():
    try:
        user_email = x.validate_user_email()
        user_password = x.validate_user_password()

        q = "SELECT * FROM users WHERE user_email = %s"
        db, cursor = x.db()
        cursor.execute(q, (user_email,))
        user = cursor.fetchone()

        # User not found
        if not user:
            return jsonify({"error": "Invalid email or password"}), 401

        # Wrong password
        if not check_password_hash(user["user_password"], user_password):
            return jsonify({"error": "Invalid email or password"}), 401

        # MFA is on: the password was right, but the user is not logged in yet.
        # The session remembers who is waiting for the code, when they started, and how many wrong codes they typed
        if user["user_mfa_enabled"]:
            session.clear()
            session["mfa_pending_user_pk"] = user["user_pk"]
            session["mfa_pending_since"] = time.time()
            session["mfa_attempts"] = 0
            # React will check for this value, and then show the MFA step if its true. 
            return jsonify({"mfa_required": True}), 200

        # MFA is off: log the user in: save the user's ID in the session
        session["user_pk"] = user["user_pk"]

        return jsonify({"success": "logged in"}), 200

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
# Login with MFA, step 2: check the code from the app.
# Only here is the user logged in, by saving user_pk in the session
@app.post("/api/login/mfa")
def login_mfa():
    try:
        pending_user_pk = session.get("mfa_pending_user_pk")
        if not pending_user_pk: return jsonify({"error": "Please log in again"}), 401

        # The code must be typed within 5 minutes after the password
        if time.time() - session["mfa_pending_since"] > 300:
            session.clear()
            return jsonify({"error": "It took too long. Please log in again"}), 401

        mfa_code = x.validate_mfa_code()

        db, cursor = x.db()
        q = "SELECT user_mfa_secret FROM users WHERE user_pk = %s"
        cursor.execute(q, (pending_user_pk,))
        user = cursor.fetchone()

        # Wrong code: count it. After 5 wrong codes, the user must type the password again,
        # so the 1.000.000 possible codes cannot be guessed one by one
        if not pyotp.TOTP(user["user_mfa_secret"]).verify(mfa_code):
            session["mfa_attempts"] += 1
            if session["mfa_attempts"] >= 5:
                session.clear()
                return jsonify({"error": "Too many wrong codes. Please log in again"}), 429
            return jsonify({"error": "The code is not correct"}), 400

        # The code is right: remove the waiting state and log the user in
        session.clear()
        session["user_pk"] = pending_user_pk

        return jsonify({"success": "logged in"}), 200

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.post("/api/logout")
def logout():
    try:
        session.clear()
        return jsonify({"success": "logged out"}), 200
    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        pass


############################## test in postman to see, if login works
@app.get("/api/current-user")
def current_user():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401
        db, cursor = x.db()

        q = "SELECT user_pk, user_fullname, user_nickname, user_email, user_mfa_enabled FROM users WHERE user_pk = %s"
        cursor.execute(q, (user_pk,))
        user = cursor.fetchone()
        if not user: return jsonify({"error": "Please log in"}), 401

        return jsonify(user), 200
    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.get("/api/roadmap")
def get_roadmap():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401
        db, cursor = x.db()

        q = "SELECT step_pk, step_number, step_title, step_description FROM steps ORDER BY step_number"
        cursor.execute(q)
        steps = cursor.fetchall()

        q = "SELECT task_pk, task_step_fk, task_number, task_title, task_description FROM tasks ORDER BY task_step_fk, task_number"
        cursor.execute(q)
        tasks = cursor.fetchall()

        q = "SELECT progress_task_fk FROM user_task_progress WHERE progress_user_fk = %s"
        cursor.execute(q, (user_pk,))
        progress = cursor.fetchall()
        completed_task_pks = [row["progress_task_fk"] for row in progress]

        # Put each task inside the step it belongs to
        for step in steps:
            step["tasks"] = []
            for task in tasks:
                if task["task_step_fk"] == step["step_pk"]:
                    task["completed"] = task["task_pk"] in completed_task_pks
                    step["tasks"].append(task)

        # Give each step a status: completed, current, up_next or available
        current_found = False
        up_next_found = False
        for step in steps:
            completed_tasks = [task for task in step["tasks"] if task["completed"]]
            step["completed_count"] = len(completed_tasks)

            if len(completed_tasks) == len(step["tasks"]):
                step["status"] = "completed"
            elif not current_found:
                step["status"] = "current"
                current_found = True
            elif not up_next_found:
                step["status"] = "up_next"
                up_next_found = True
            else:
                step["status"] = "available"

        return jsonify(steps), 200
    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.post("/api/tasks/<task_pk>/complete")
def complete_task(task_pk):
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401
        db, cursor = x.db()

        # A row in user_task_progress = the user has completed the task
        q = "INSERT INTO user_task_progress (progress_user_fk, progress_task_fk) VALUES (%s, %s)"
        cursor.execute(q, (user_pk, task_pk))
        db.commit()

        # Return the updated roadmap, so the frontend gets the new checkmark and status
        return get_roadmap()

    except Exception as ex:
        ic(ex)
        # Task already completed (the primary key does not allow the same row twice)
        if "Duplicate entry" in str(ex):
            return jsonify({"error": "This task is already completed"}), 409

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.delete("/api/tasks/<task_pk>/uncomplete")
def uncomplete_task(task_pk):
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401
        db, cursor = x.db()

        # Deleting the row = the task is no longer completed
        # Both the user and the task are in WHERE, so a user can only remove their own progress
        q = "DELETE FROM user_task_progress WHERE progress_user_fk = %s AND progress_task_fk = %s"
        cursor.execute(q, (user_pk, task_pk))
        db.commit()

        # Return the updated roadmap, so the frontend gets the new checkmark and status
        return get_roadmap()

    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()
        

##############################
@app.post("/api/update-profile")
def update_profile():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401

        # Same validation as in signup
        user_fullname = x.validate_user_fullname()
        user_nickname = x.validate_user_nickname()

        # WHERE user_pk = the logged-in user, so a user can only update their own profile
        q = "UPDATE users SET user_fullname = %s, user_nickname = %s WHERE user_pk = %s"

        db, cursor = x.db()
        cursor.execute(q, (user_fullname, user_nickname, user_pk))
        db.commit()

        # Return the updated user, so the frontend gets the new name right away
        return current_user()

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
@app.post("/api/change-password")
def change_password():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401

        # The current password, to check that it is really the user
        current_password = request.get_json().get("current_password", "")

        # The new password, with the same validation as in signup (at least 8 characters)
        user_password = x.validate_user_password()

        db, cursor = x.db()
        q = "SELECT user_password FROM users WHERE user_pk = %s"
        cursor.execute(q, (user_pk,))
        user = cursor.fetchone()

        # Wrong current password: the new password is not saved
        if not check_password_hash(user["user_password"], current_password):
            return jsonify({"error": "Your current password is not correct"}), 400

        # Save the new password as a hash, like in signup
        q = "UPDATE users SET user_password = %s WHERE user_pk = %s"
        cursor.execute(q, (generate_password_hash(user_password), user_pk))
        db.commit()

        return jsonify({"success": "password changed"}), 200

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
# Turning MFA on, part 1: make a secret key and send the link the QR code is made from.
# The key is saved, but MFA is not on yet (user_mfa_enabled stays 0)
@app.post("/api/mfa/setup")
def mfa_setup():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401

        mfa_secret = pyotp.random_base32()

        db, cursor = x.db()
        q = "UPDATE users SET user_mfa_secret = %s WHERE user_pk = %s"
        cursor.execute(q, (mfa_secret, user_pk))
        db.commit()

        # The link the authenticator app reads from the QR code
        mfa_uri = pyotp.TOTP(mfa_secret).provisioning_uri(name="NextStep account", issuer_name="NextStep")

        return jsonify({"mfa_uri": mfa_uri}), 200

    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
# Turning MFA on, part 2: MFA is only turned on if the first code from the app is right
@app.post("/api/mfa/confirm")
def mfa_confirm():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401

        mfa_code = x.validate_mfa_code()

        db, cursor = x.db()
        q = "SELECT user_mfa_secret FROM users WHERE user_pk = %s"
        cursor.execute(q, (user_pk,))
        user = cursor.fetchone()

        if not pyotp.TOTP(user["user_mfa_secret"]).verify(mfa_code):
            return jsonify({"error": "The code is not correct"}), 400

        q = "UPDATE users SET user_mfa_enabled = 1 WHERE user_pk = %s"
        cursor.execute(q, (user_pk,))
        db.commit()

        return jsonify({"success": "two-factor authentication turned on"}), 200

    except Exception as ex:
        ic(ex)
        # Validation error (from x.py)
        if len(ex.args) > 1 and ex.args[1] == 400:
            return jsonify({"error": ex.args[0]}), 400

        # System or developer error
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()


##############################
# Turning MFA off. The key is removed too, so a new one is made if MFA is turned on again
@app.post("/api/mfa/disable")
def mfa_disable():
    try:
        user_pk = session.get("user_pk")
        if not user_pk: return jsonify({"error": "Please log in"}), 401

        db, cursor = x.db()
        q = "UPDATE users SET user_mfa_secret = NULL, user_mfa_enabled = 0 WHERE user_pk = %s"
        cursor.execute(q, (user_pk,))
        db.commit()

        return jsonify({"success": "two-factor authentication turned off"}), 200

    except Exception as ex:
        ic(ex)
        return jsonify({"error": "system error"}), 500
    finally:
        if "cursor" in locals(): cursor.close()
        if "db" in locals(): db.close()
