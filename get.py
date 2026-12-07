import requests as r
data=r.get("http://localhost:3000/laptops").json()

for i in data:
    print(i)
    print("-----------------------------------------------------------------------------------------------")


print("Total number of laptops:", len(data))

id=int(input())
d=r.get(f"http://localhost:3000/laptops/{id}").json()
print(d)
