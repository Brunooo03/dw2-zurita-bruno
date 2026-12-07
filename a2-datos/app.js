// 1. ARRAY de 8 objetos (cursos de una academia) con 5 propiedades cada uno
const cursos = [
  { id: 1, nombre: "HTML y CSS",          categoria: "Frontend",     precio: 120, horas: 30 },
  { id: 2, nombre: "JavaScript Básico",   categoria: "Frontend",     precio: 150, horas: 40 },
  { id: 3, nombre: "JavaScript Avanzado", categoria: "Frontend",     precio: 200, horas: 50 },
  { id: 4, nombre: "Node.js",             categoria: "Backend",      precio: 220, horas: 45 },
  { id: 5, nombre: "Express",             categoria: "Backend",      precio: 180, horas: 35 },
  { id: 6, nombre: "MongoDB",             categoria: "Datos",        precio: 160, horas: 30 },
  { id: 7, nombre: "SQL",                 categoria: "Datos",        precio: 140, horas: 32 },
  { id: 8, nombre: "Git y GitHub",        categoria: "Herramientas", precio: 80,  horas: 15 }
];

// 2. FILTER: solo los cursos de Frontend
const frontend = cursos.filter(curso => curso.categoria === "Frontend");

// 2. MAP: nombre + precio con 10 % de descuento
const conDescuento = cursos.map(curso => ({
  nombre: curso.nombre,
  precioFinal: curso.precio * 0.9
}));

// 2. REDUCE: total y promedio de precios
const total = cursos.reduce((acumulado, curso) => acumulado + curso.precio, 0);
const promedio = total / cursos.length;

// 3. LOCALSTORAGE con JSON.stringify y JSON.parse
const textoJSON = JSON.stringify(cursos);
localStorage.setItem("cursos", textoJSON);
const recuperados = JSON.parse(localStorage.getItem("cursos"));

// ---------- Mostrar todo en la página ----------
const tabla = (columnas, filas) => `
  <table>
    <tr>${columnas.map(c => `<th>${c}</th>`).join("")}</tr>
    ${filas.map(f => `<tr>${f.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}
  </table>`;

const etiqueta = texto => `<span class="tag">${texto}</span>`;

document.getElementById("contenido").innerHTML = `
  <section>
    <h2><span>1</span>Array original (${cursos.length} objetos, 5 propiedades)</h2>
    ${tabla(["ID", "Nombre", "Categoría", "Precio", "Horas"],
      cursos.map(c => [c.id, c.nombre, etiqueta(c.categoria), `$${c.precio}`, c.horas]))}
  </section>

  <section>
    <h2><span>2</span>filter → cursos de Frontend (${frontend.length})</h2>
    ${tabla(["Nombre", "Precio"], frontend.map(c => [c.nombre, `$${c.precio}`]))}
  </section>

  <section>
    <h2><span>3</span>map → precio con 10 % de descuento</h2>
    ${tabla(["Nombre", "Precio final"], conDescuento.map(c => [c.nombre, `$${c.precioFinal.toFixed(2)}`]))}
  </section>

  <section>
    <h2><span>4</span>reduce → total y promedio</h2>
    <div class="stats">
      <div class="stat"><b>$${total}</b>Total</div>
      <div class="stat"><b>$${promedio.toFixed(2)}</b>Promedio</div>
    </div>
  </section>

  <section>
    <h2><span>5</span>localStorage → JSON.stringify y JSON.parse</h2>
    <p class="ok">✔ Guardado como texto JSON (${textoJSON.length} caracteres)</p>
    <pre>${textoJSON.slice(0, 220)}...</pre>
    <p class="ok">✔ Leído de nuevo con JSON.parse: ${recuperados.length} objetos recuperados</p>
    ${tabla(["Primer objeto recuperado", "Valor"],
      Object.entries(recuperados[0]).map(([clave, valor]) => [clave, valor]))}
  </section>
`;

// También se muestra en consola (opcional)
console.log("Array original:", cursos);
console.log("Frontend:", frontend);
console.log("Con descuento:", conDescuento);
console.log(`Total: ${total} | Promedio: ${promedio.toFixed(2)}`);
console.log("Recuperado de localStorage:", recuperados);
