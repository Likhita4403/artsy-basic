import requests
from tokenManager import get_access_token

def search_artists(query, token):
  if not token:
    print(token)
    return "Failed to get access token", 500
  
  url = "https://api.artsy.net/api/search"
  headers = {
    "X-XAPP-Token": token 
  }
  params = {
    "q": query,
    "size": 10,
    "type": "artist"
  }
  
  response = requests.get(url, headers=headers, params=params)
  
  if response.status_code == 200:
    results = response.json().get("_embedded", {}).get("results", [])
    
    artists = []
    for artist in results:
      artist_id = artist["_links"]["self"]["href"].split("/")[-1]
      artist_name = artist["title"]
      artist_image = artist["_links"].get("thumbnail", {}).get("href", "/assets/shared/missing_image.png")

      if artist_image == "/assets/shared/missing_image.png":
        artist_image = "/static/images/artsy_logo.svg"
      
      artists.append({
        "id": artist_id,
        "name": artist_name,
        "image": artist_image
      })
    
    return artists
  else:
    return f"Error: {response.status_code}, {response.text}", 500