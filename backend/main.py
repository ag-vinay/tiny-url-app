from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import string
import random
from typing import Dict

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (adjust in production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for URL mappings
url_mapping: Dict[str, str] = {}


class URLRequest(BaseModel):
    target_url: str


class URLResponse(BaseModel):
    key: str
    tiny_url: str


def generate_key(length: int = 6) -> str:
    """Generate a random key for the tiny URL"""
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))


@app.post("/generate/tinyurl", response_model=URLResponse)
async def generate_tiny_url(request: URLRequest):
    """
    Generate a tiny URL for the given target URL.
    
    Args:
        request: URLRequest containing the target_url
    
    Returns:
        URLResponse with the generated key and tiny_url
    """
    if not request.target_url:
        raise HTTPException(status_code=400, detail="target_url is required")
    
    # Generate a unique key
    key = generate_key()
    while key in url_mapping:
        key = generate_key()
    
    # Store the mapping
    url_mapping[key] = request.target_url
    
    # Return the tiny URL
    tiny_url = f"http://localhost:8000/redirect/{key}"
    
    return URLResponse(key=key, tiny_url=tiny_url)


@app.get("/redirect/{key}")
async def redirect_to_url(key: str):
    """
    Redirect to the original URL based on the tiny URL key.
    
    Args:
        key: The tiny URL key
    
    Returns:
        Redirect response to the original URL
    """
    if key not in url_mapping:
        raise HTTPException(status_code=404, detail="Tiny URL not found")
    
    target_url = url_mapping[key]
    return Response(status_code=302, headers={"Location": target_url})


@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Tiny URL API is running"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
