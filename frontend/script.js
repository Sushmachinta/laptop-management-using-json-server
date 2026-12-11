
const API = "https://laptop-management-using-json-server-4.onrender.com/laptops";

const fields = ["name", "brand", "processor", "ram", "storage", "price"];

function getFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        brand: document.getElementById("brand").value.trim(),
        processor: document.getElementById("processor").value.trim(),
        ram: document.getElementById("ram").value.trim(),
        storage: document.getElementById("storage").value.trim(),
        price: Number(document.getElementById("price").value)
    };
}

function showMessage(message, success = true) {
    const msg = document.getElementById("message");
    msg.textContent = message;
    msg.style.color = success ? "#15803d" : "#dc2626";
}

function clearMessage() {
    document.getElementById("message").textContent = "";
}

// GET: Display all laptops
async function getLaptops() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to fetch laptops");
        }

        const data = await response.json();
        displayLaptops(data);

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Display laptop records in table
function displayLaptops(data) {
    const table = document.getElementById("laptopTable");
    table.innerHTML = "";

    if (data.length === 0) {
        table.textContent = "No laptops found.";
        return;
    }

    data.forEach(laptop => {
        const row = document.createElement("tr");

        const values = [
            laptop.id,
            laptop.name,
            laptop.brand,
            laptop.processor,
            laptop.ram,
            laptop.storage,
            "₹" + laptop.price
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "DELETE";
        deleteButton.className = "btn danger";

        deleteButton.addEventListener("click", () => {
            deleteLaptop(laptop.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// GET: Search one laptop by ID
async function getLaptopById() {
    const id = document.getElementById("searchId").value.trim();

    if (!id) {
        showMessage("Please enter a laptop ID.", false);
        return;
    }

    try {
        const response = await fetch(`${API}/${encodeURIComponent(id)}`);

        if (!response.ok) {
            throw new Error("Laptop not found");
        }

        const laptop = await response.json();
        displayLaptops([laptop]);
        showMessage("Laptop found successfully.");

    } catch (error) {
        showMessage(error.message, false);
    }
}

// POST: Add a new laptop
async function addLaptop() {
    const form = document.getElementById("laptopForm");

    if (!form.reportValidity()) {
        return;
    }

    const laptop = getFormData();

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(laptop)
        });

        if (!response.ok) {
            throw new Error("Unable to add laptop");
        }

        const result = await response.json();

        showMessage(`Laptop added successfully! ID: ${result.id}`);
        form.reset();
        getLaptops();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// PUT: Replace all laptop details
async function updateLaptop() {
    const id = document.getElementById("id").value.trim();

    if (!id) {
        showMessage("Enter the laptop ID to update.", false);
        return;
    }

    const form = document.getElementById("laptopForm");

    if (!form.reportValidity()) {
        return;
    }

    const laptop = getFormData();

    try {
        const response = await fetch(
            `${API}/${encodeURIComponent(id)}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(laptop)
            }
        );

        if (!response.ok) {
            throw new Error("Laptop not found or update failed");
        }

        showMessage("Laptop replaced successfully!");
        form.reset();
        getLaptops();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// PATCH: Update only the fields you enter
async function patchLaptop() {
    const id = document.getElementById("id").value.trim();

    if (!id) {
        showMessage("Enter the laptop ID to update.", false);
        return;
    }

    const laptop = {};

    fields.forEach(field => {
        const value = document.getElementById(field).value.trim();

        if (value !== "") {
            laptop[field] = field === "price" ? Number(value) : value;
        }
    });

    if (Object.keys(laptop).length === 0) {
        showMessage("Enter at least one field to update.", false);
        return;
    }

    try {
        const response = await fetch(
            `${API}/${encodeURIComponent(id)}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(laptop)
            }
        );

        if (!response.ok) {
            throw new Error("Laptop not found or update failed");
        }

        showMessage("Selected laptop details updated!");
        document.getElementById("laptopForm").reset();
        getLaptops();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// DELETE: Remove laptop
async function deleteLaptop(id) {
    if (!confirm(`Are you sure you want to delete laptop ID ${id}?`)) {
        return;
    }

    try {
        const response = await fetch(
            `${API}/${encodeURIComponent(id)}`,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error("Unable to delete laptop");
        }

        showMessage("Laptop deleted successfully!");
        getLaptops();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Load all laptops when page opens
getLaptops();
