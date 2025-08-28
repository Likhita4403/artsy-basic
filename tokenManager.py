import os
from datetime import datetime, timezone
import requests

client_id = "ad1bb6cb3564a1bff9ee" 
client_secret = "c43d54922de3ad4a5abec8eb45dd9004"
xapp_token = None
expiry_time = None

expiry_time = datetime.fromisoformat(expiry_time) if expiry_time else None

def is_token_expired():
  if not xapp_token or not expiry_time:
      return True
  return datetime.now().replace(tzinfo=timezone.utc) > expiry_time

def refresh_access_token():
  global xapp_token, expiry_time
  url = "https://api.artsy.net/api/tokens/xapp_token"
  data = {
      "client_id": client_id,
      "client_secret": client_secret,
  }

  print("Details: ", data)
  response = requests.post(url, params=data)
  if response.status_code == 200 or response.status_code == 201:
    token_data = response.json()
    xapp_token = token_data["token"]
    print(xapp_token)
    expiry_time = datetime.fromisoformat(token_data["expires_at"])

    print("Token refreshed successfully.")
  else:
    print("Error refreshing token ", response.status_code, response.text)
    

def get_access_token():
  if is_token_expired():
    refresh_access_token()
  return xapp_token