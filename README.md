# Laptop Management System Using JSON Server
## **🌐 Live Project**

- **Frontend (Netlify):** [Laptop Management Website](https://deft-kashata-f9ddd2.netlify.app)
- **Backend (Render):** [Laptop Management API](https://laptop-management-using-json-server-4.onrender.com)

## Project Overview

The **Laptop Management System** is a simple CRUD application developed to manage laptop details using JSON Server and Python Requests. It allows users to add, view, update, and delete laptop records.

The project also includes a frontend developed using HTML, CSS, and JavaScript.

## Technologies Used

- **HTML** – Structure of the webpage
- **CSS** – Styling and layout
- **JavaScript** – Frontend functionality
- **Python** – API operations using Requests
- **JSON Server** – Mock REST API
- **Node.js & npm** – Package management

## Project Structure

```text
laptop-management/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   └── laptops.json
│
├── get.py
├── post.py
├── put.py
├── patch.py
├── delete.py
│
└── README.md
```

## Features

- View all laptop records
- Add new laptop details
- Update complete laptop information
- Modify specific laptop details
- Delete laptop records
- Manage laptop data through REST API endpoints

## Laptop Details

Each laptop record contains:

- ID
- Name
- Brand
- Processor
- RAM
- Storage
- Price

## CRUD Operations

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new laptop |
| Read | GET | Retrieve laptop details |
| Update | PUT | Replace an existing laptop record |
| Partial Update | PATCH | Modify selected laptop details |
| Delete | DELETE | Remove a laptop record |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd laptop-management
```

### 2. Install JSON Server

```bash
npm install json-server
```

### 3. Start JSON Server

Navigate to the server folder:

```bash
cd server
```

Run:

```bash
npx json-server --watch laptops.json --port 3000
```

The API will be available at:

```text
http://localhost:3000/laptops
```

### 4. Install Python Requests

Open another terminal and run:

```bash
pip install requests
```

### 5. Run Python Files

For example:

```bash
python get.py
python post.py
python put.py
python patch.py
python delete.py
```

### 6. Run the Frontend

1. Open the `frontend` folder in VS Code.
2. Open `index.html`.
3. Right-click and select **Open with Live Server**.
4. Use the application in your browser.

**Note:** Keep JSON Server running while using the frontend or Python scripts.

## API Endpoints

Base URL:

```text
http://localhost:3000/laptops
```

| Method | Endpoint |
|---|---|
| GET | `/laptops` |
| POST | `/laptops` |
| PUT | `/laptops/:id` |
| PATCH | `/laptops/:id` |
| DELETE | `/laptops/:id` |

## Learning Outcomes

- Understanding REST API concepts
- Implementing CRUD operations
- Working with JSON data
- Using Python Requests
- Creating APIs using JSON Server
- Connecting frontend applications with backend APIs

## Author

**Sushma Chinta**

