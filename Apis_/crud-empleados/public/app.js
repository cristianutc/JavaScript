// funcion para ver empleados
async function cargarEmpleados() {
  const respuesta = await fetch("/empleados");

  const empleados = await respuesta.json();

  const resultado = document.getElementById("resultado");

  resultado.innerHTML = "";

  for (const empleado of empleados) {
    resultado.innerHTML += `
        
        <div>

        <strong>
            ${empleado.nombre}
        </strong>

            -
            ${empleado.puesto}

            -
            $${empleado.salario}

             <button
            onclick="editarEmpleado(
            ${empleado.id},
            '${empleado.nombre}',
            '${empleado.puesto}',
            ${empleado.salario})">

            Editar

            </button>

            <button
            onclick="eliminarEmpleado(${empleado.id})">
            Eliminar
            </button>

        </div>
        <hr>

        `;
  }
}

// funcion para agregar empleado
async function agregarEmpleado() {
  const nombre = document.getElementById("nombre").value;

  const puesto = document.getElementById("puesto").value;

  const salario = document.getElementById("salario").value;

  if (!nombre || !puesto || !salario) {
    alert("Todos los campos son obligatorios");

    return;
  }

  if (empleadoEditando) {
    await fetch(`/empleados/${empleadoEditando}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        nombre,
        puesto,
        salario,
      }),
    });

    empleadoEditando = null;
  } else {
    await fetch("/empleados", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        nombre,
        puesto,
        salario,
      }),
    });
  }

  document.getElementById("nombre").value = "";
  document.getElementById("puesto").value = "";
  document.getElementById("salario").value = "";

  document.getElementById("btnGuardar").textContent = "Agregar"

  cargarEmpleados();
}

// funcion para eliminar empleado
async function eliminarEmpleado(id) {
  console.log("Eliminar:", id);

  if (!confirm("Eliminar empleado")) {
    return;
  }

  await fetch(`/empleados/${id}`, {
    method: "DELETE",
  });

  cargarEmpleados();
}

let empleadoEditando = null; //variable global

//funcion para editar empleado
function editarEmpleado(id, nombre, puesto, salario) {
  empleadoEditando = id;

  document.getElementById("nombre").value = nombre;
  document.getElementById("puesto").value = puesto;
  document.getElementById("salario").value = salario;

  document.getElementById("btnGuardar").textContent = "Actualizar";

}
