from flask import Flask, request, jsonify 
import re 
 
app = Flask(__name__) 
 
# Email validation function 
def is_valid_email(email): 
    pattern = r'^[A-Za-z0-9._%+-]+@[A-Za-z09.-]+\.[A-Za-z]{2,}$' 
    return re.match(pattern, email) 
 
# Student Registration API 
@app.route('/register', methods=['POST']) 
def register(): 
    data = request.get_json() 
    name = data.get("name") 
    email = data.get("email") 

    if not name or not email: 
        return jsonify({ 
            "status": "Error", 
            "message": "Name and Email are required."
     }), 400 
 
    # Validate email 
    if not is_valid_email(email): 
        return jsonify({ 
            "status": "Error", 
            "message": "Invalid email format." 
        }), 400 
 
    # Success response 
    return jsonify({ 
        "status": "Success", 
        "message": "Student registered successfully.", 
        "student": { 
            "name": name, 
            "email": email 
        } 
    }), 201 
 
if __name__ == '__main__': 
    app.run(debug=True)