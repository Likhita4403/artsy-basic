# Artsy Basic

A web application that allows users to search for artists and view their details using the [Artsy API](https://developers.artsy.net/).  
Built with **Flask, HTML, CSS, JavaScript (AJAX)**.

---
## System Overview

The application follows a simple client-server flow:

1. **Frontend** sends a request to the **Backend**.  
2. **Backend** forwards the request to the **Artsy API**.  
3. **Artsy** responds with data.  
4. **Backend** sends the processed response back to the **Frontend**.

<img width="1508" height="478" alt="image" src="https://github.com/user-attachments/assets/163edd3a-7e86-4952-a1a6-4d4033fc1c89" />

---
## Features
- Search for artists by name  
- Display results as artist cards with images  
- Click on a card to view details (name, birth/death year, nationality, biography)  
- Handles missing images/data gracefully  
- Deployment-ready on Google Cloud App Engine

---

## Tech Stack
- Python (Flask)  
- HTML, CSS, JavaScript (AJAX)  
- Artsy API (Authentication, Search, Artist endpoints)  
- Google Cloud Platform  

---

## Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/Likhita4403/artsy-basic.git
   cd artsy-basic
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
3. Get an Artsy Client ID and Client Secret from Artsy Developers and add them in tokenManager.py.
4. Run the app:
   ```bash
   python main.py
Open http://localhost:8080 in your browser
  
