const form = document.getElementById("costForm");
const tabla = document.getElementById("tablaCostes");
const exportBtn = document.getElementById("exportBtn");

let datos = JSON.parse(localStorage.getItem("costes")) || [];

render();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const registro = {
    proveedor: document.getElementById("proveedor").value.trim(),
    fecha: document.getElementById("fecha").value,
    partida: document.getElementById("partida").value.trim(),
    cantidad: parseFloat(document.getElementById("cantidad").value),
    precio: parseFloat(document.getElementById("precio").value),
  };

  datos.push(registro);
  guardar();
  render();
  form.reset();
});

// Guardar en localStorage
function guardar() {
  localStorage.setItem("costes", JSON.stringify(datos));
}

// Mostrar en tabla
function render() {
  tabla.innerHTML = "";

  datos.forEach((r, i) => {
    const fila = document.createElement("tr");
    fila.classList.add("border-b");

    fila.innerHTML = `
      <td class="p-2">${r.proveedor}</td>
      <td class="p-2">${r.fecha}</td>
      <td class="p-2">${r.partida}</td>
      <td class="p-2">${r.cantidad}</td>
      <td class="p-2">${r.precio.toFixed(2)}</td>
      <td class="p-2 font-bold">${(r.cantidad * r.precio).toFixed(2)}</td>
      <td class="p-2 text-red-500 cursor-pointer" onclick="eliminar(${i})">❌</td>
    `;

    tabla.appendChild(fila);
  });
}

function eliminar(i) {
  datos.splice(i, 1);
  guardar();
  render();
}

// Exportar a Excel
exportBtn.addEventListener("click", () => {
  const hoja = XLSX.utils.json_to_sheet(
    datos.map(r => ({
      Proveedor: r.proveedor,
      Fecha: r.fecha,
      Partida: r.partida,
      Cantidad: r.cantidad,
      Precio: r.precio,
      Total: r.cantidad * r.precio
    }))
  );

  const libro = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(libro, hoja, "Costes");

  XLSX.writeFile(libro, "costes.xlsx");
});
