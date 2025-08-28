import requests

def get_artist_details(artist_id, token):
  url = f"https://api.artsy.net/api/artists/{artist_id}"
  headers = {
    "X-XAPP-Token": token
  }
  response = requests.get(url, headers=headers)
  
  if response.status_code == 200:
    artist_data = response.json()
    artist_details = {
      "name": artist_data.get("name", "Unknown"),
      "birthday": artist_data.get("birthday", "Unknown"),
      "deathday": artist_data.get("deathday", "Unknown"),
      "nationality": artist_data.get("nationality", "Unknown"),
      "biography": artist_data.get("biography", "No biography available"),
    }
    return artist_details
  else:
    return {"error": f"Failed to retrieve artist details. Status code: {response.status_code}"}