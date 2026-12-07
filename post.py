
import requests as r
new = {
    "id": 21,
    "name": "Microsoft Laptop 5",
    "brand": "Microsoft",
    "processor": "Intel Core i7",
    "ram": "16GB",
    "storage": "512GB SSD",
    "price": 115000
}

res = r.post("http://localhost:3000/laptops/3", json=new)

print(res.json())