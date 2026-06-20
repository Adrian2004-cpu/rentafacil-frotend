const API = "http://localhost:8080/api/vehiculos";

async function listarVehiculos() {
    const response = await fetch(API);
    const data = await response.json();

    document.getElementById("resultado").textContent =
        JSON.stringify(data, null, 2);
}

async function buscarVehiculo() {
    const id = document.getElementById("idBuscar").value;

    const response = await fetch(`${API}/${id}`);
    const data = await response.json();

    document.getElementById("resultado").textContent =
        JSON.stringify(data, null, 2);
}

async function crearVehiculo() {
    const vehiculo = {
        modelo: document.getElementById("modelo").value,
        categoria: document.getElementById("categoria").value,
        descripcion: document.getElementById("descripcion").value,
        precioPorDia: parseFloat(document.getElementById("precio").value),
        unidadesDisponibles: parseInt(document.getElementById("stock").value)
    };

    const response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(vehiculo)
    });

    const data = await response.json();

    document.getElementById("resultado").textContent =
        JSON.stringify(data, null, 2);
}

async function actualizarVehiculo() {
    const id = document.getElementById("idBuscar").value;

    const vehiculo = {
        modelo: document.getElementById("modelo").value,
        categoria: document.getElementById("categoria").value,
        descripcion: document.getElementById("descripcion").value,
        precioPorDia: parseFloat(document.getElementById("precio").value),
        unidadesDisponibles: parseInt(document.getElementById("stock").value)
    };

    const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(vehiculo)
    });

    const data = await response.json();

    document.getElementById("resultado").textContent =
        JSON.stringify(data, null, 2);
}

async function eliminarVehiculo() {
    const id = document.getElementById("idBuscar").value;

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    document.getElementById("resultado").textContent =
        "Vehículo eliminado correctamente";
}