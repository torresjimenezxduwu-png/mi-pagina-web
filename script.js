let nombre = prompt("Ingresa tu nombre:");

if (!nombre || nombre.trim() === "") {
    nombre = "Usuario";
}

document.getElementById("saludo").innerText =
"Bienvenido, " + nombre;

// mostrar preferencias
document.getElementById("preferencias").classList.remove("oculto");