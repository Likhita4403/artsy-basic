import os
from flask import Flask, jsonify, request, send_from_directory
from search import search_artists
from tokenManager import get_access_token 
from getArtist import get_artist_details
from dotenv import load_dotenv

app = Flask(__name__, static_folder="static")
load_dotenv()

@app.route("/")
def home():
    return app.send_static_file('index.html')

@app.route('/authenticate')
def getToken():
    access_token = get_access_token()
    return f"Access Token: {access_token}"

@app.route('/search')
def search():
    token = get_access_token()
    query = request.args.get("q", "")
    if not query:
        return "No query provided", 400

    artists = search_artists(query, token)
    
    if isinstance(artists, str):
        return artists, 500
    
    return jsonify(artists)

@app.route("/artist/<id>")
def artist_info(id):
    token = get_access_token()
    artist_details = get_artist_details(id, token)
    return jsonify(artist_details)

if __name__ == '__main__':
    app.run(debug=True)