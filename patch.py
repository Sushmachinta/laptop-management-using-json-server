import requests as r
new = {
    "storage": "512GB SSD",
    "price": 115000
}

res = r.patch("http://localhost:3000/laptops/3", json=new)

print(res.json())