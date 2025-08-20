async function cargarRutina() {
  const res = await fetch("rutina.json");
  const data = await res.json();
  const lista = document.getElementById("lista-ejercicios");

  data.ejercicios.forEach(ej => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${ej.nombre}</strong><br>Series: ${ej.series} (al fallo)`;
    lista.appendChild(li);
  });
}

cargarRutina();