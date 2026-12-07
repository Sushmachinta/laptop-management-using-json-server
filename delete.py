import requests as r
res = r.delete("http://localhost:3000/laptops/21")

print(res.json())