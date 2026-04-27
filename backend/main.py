import json
import os
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel
from a2wsgi import ASGIMiddleware

asgi_app = FastAPI()

# Enable CORS
asgi_app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@asgi_app.options("/api/login")
async def login_options():
    return {}

@asgi_app.get("/")
async def health_check():
    return {"status": "alive", "message": "Backend is running"}

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "db.json")

def load_db():
    if not os.path.exists(DB_PATH):
        data = {"banners": {"desktop": "", "mobile": ""}, "categories": [], "products": []}
        save_db(data)
        return data
    with open(DB_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

def save_db(data):
    with open(DB_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4)

# Models
class Banner(BaseModel):
    desktop: str
    mobile: str

class Category(BaseModel):
    id: str
    title: str
    type: str # 'main', 'sub', 'strip'
    image_desktop: Optional[str] = None
    image_mobile: Optional[str] = None
    url: Optional[str] = None
    hidden: bool = False
    order: int = 0

class Product(BaseModel):
    id: int
    code: str
    name: str
    categoryId: str
    image: str
    price: str
    originalPrice: str
    priceNote: str
    isOffer: bool = False
    url: Optional[str] = None
    learnMoreUrl: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

# Auth
@asgi_app.post("/api/login")
async def login(req: LoginRequest):
    if req.username == "admin" and req.password == "123456":
        return {"token": "fake-admin-token", "status": "success"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

@asgi_app.options("/api/login")
async def login_options():
    return {}

# Public APIs
@asgi_app.get("/api/banners")
async def get_banners():
    db = load_db()
    return db["banners"]

@asgi_app.get("/api/categories")
async def get_categories():
    db = load_db()
    # Filter out hidden categories for public view and sort by order
    cats = [c for c in db["categories"] if not c.get("hidden", False)]
    return sorted(cats, key=lambda x: x.get("order", 0))

@asgi_app.get("/api/products/{category_id}")
async def get_products(category_id: str):
    db = load_db()
    products = [p for p in db["products"] if p["categoryId"] == category_id]
    return products

# Admin APIs (Dashbord)
@asgi_app.get("/api/admin/all")
async def admin_get_all():
    return load_db()

@asgi_app.post("/api/admin/banners")
async def update_banners(banners: Banner):
    db = load_db()
    db["banners"] = banners.dict()
    save_db(db)
    return db["banners"]

@asgi_app.post("/api/admin/categories")
async def save_category(category: Category):
    db = load_db()
    # If exists, update; else append
    existing = next((c for c in db["categories"] if c["id"] == category.id), None)
    if existing:
        db["categories"].remove(existing)
    db["categories"].append(category.dict())
    save_db(db)
    return category

@asgi_app.delete("/api/admin/categories/{cat_id}")
async def delete_category(cat_id: str):
    db = load_db()
    db["categories"] = [c for c in db["categories"] if c["id"] != cat_id]
    # Also remove products belonging to this category? (Optional but safer)
    db["products"] = [p for p in db["products"] if p["categoryId"] != cat_id]
    save_db(db)
    return {"status": "deleted"}

@asgi_app.post("/api/admin/products")
async def save_product(product: Product):
    db = load_db()
    existing = next((p for p in db["products"] if p["id"] == product.id), None)
    if existing:
        db["products"].remove(existing)
    else:
        # If new product, ensure unique ID if it was sent as 0 or something
        if product.id <= 0:
            product.id = max([p["id"] for p in db["products"]] + [0]) + 1
            
    db["products"].append(product.dict())
    save_db(db)
    return product

@asgi_app.delete("/api/admin/products/{prod_id}")
async def delete_product(prod_id: int):
    db = load_db()
    db["products"] = [p for p in db["products"] if p["id"] != prod_id]
    save_db(db)
    return {"status": "deleted"}

# Bridge for GoDaddy/PythonAnywhere (WSGI)
app = ASGIMiddleware(asgi_app)
application = app

if __name__ == "__main__":
    import uvicorn
    # Locally we run the raw ASGI app
    uvicorn.run(asgi_app, host="0.0.0.0", port=8000)
