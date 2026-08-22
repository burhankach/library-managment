import requests 

from config.config import BASE_URL

# Connection Code 
def get(endpoint, params = None) :
    try :
        response = requests.get(
            f"{BASE_URL}{endpoint}",
            params=params
        )
        return response
    except requests.exceptions.ConnectionError:
        print("\n Could not connect to backend")
        return None

# All API calls 
def search_book(title) :
    return get(
        "/api/books/search",
        params = {"title" : title}
    )

