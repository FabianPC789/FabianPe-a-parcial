let cursos = [];

fetch("courses.json")
  .then((res) => res.json())
  .then((data) => {
    cursos = data;
    mostrarCursos(cursos);
    llenarSelect();
  });

function mostrarCursos(lista) {
  let html = "<div class='grid'>";

  lista.forEach((c) => {
    html += `
<div class="card">

<img src="${c.imagen}" alt="${c.nombre}">

<div class="contenido">

<h3>${c.nombre}</h3>
<p>${c.categoria}</p>
<p>${c.profesor}</p>
<p>${c.duracion}</p>
<p>$${c.precio}</p>
<p>${c.disponible ? "Disponible" : "No disponible"}</p>

<button class="btn" onclick="verDetalle(${c.id})">
Ver más
</button>

</div>
</div>
`;
  });

  html += "</div>";

  document.getElementById("app").innerHTML = html;
}

function verDetalle(id) {
  let c = cursos.find((x) => x.id == id);

  document.getElementById("detalle").innerHTML = `
<h2>${c.nombre}</h2>
<p>${c.descripcion}</p>
<p><b>Profesor:</b> ${c.profesor}</p>
<p><b>Duración:</b> ${c.duracion}</p>
<p><b>Nivel:</b> ${c.nivel}</p>
<p><b>Precio:</b> $${c.precio}</p>
<ul>
${c.temario.map((t) => "<li>" + t + "</li>").join("")}
</ul>
`;

  document.getElementById("modal").style.display = "block";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

document.getElementById("buscador").addEventListener("input", () => {
  let texto = buscador.value.toLowerCase();

  let filtrados = cursos.filter((c) => c.nombre.toLowerCase().includes(texto));

  mostrarCursos(filtrados);
});

function filtrarCategoria(cat) {
  if (cat == "Todos") {
    mostrarCursos(cursos);
    return;
  }

  let filtrados = cursos.filter((c) => c.categoria == cat);

  mostrarCursos(filtrados);
}

function llenarSelect() {
  let select = document.getElementById("curso");

  cursos.forEach((c) => {
    select.innerHTML += `<option>${c.nombre}</option>`;
  });
}

document.getElementById("formulario").addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    nombre.value == "" ||
    correo.value == "" ||
    curso.value == "" ||
    mensaje.value == ""
  ) {
    msg.innerHTML = "Completa todos los campos";
    msg.style.color = "red";
  } else {
    msg.innerHTML = "Consulta enviada correctamente";
    msg.style.color = "green";
  }
});
