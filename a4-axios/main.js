const URL_API = 'https://jsonplaceholder.typicode.com/users';

const estado = document.getElementById('estado');
const contenedor = document.getElementById('usuarios');
const buscador = document.getElementById('buscador');
const contador = document.getElementById('contador');

// Aquí guardo los usuarios para poder filtrarlos sin volver a pedirlos
let usuarios = [];

// Un color distinto para el avatar de cada usuario
const colores = ['#0ea5e9', '#f97316', '#22c55e', '#a855f7', '#ef4444',
                 '#eab308', '#14b8a6', '#ec4899', '#6366f1', '#84cc16'];

// "Leanne Graham" -> "LG"  (ignora títulos como "Mrs.")
function obtenerIniciales(nombre) {
  return nombre
    .split(' ')
    .filter((palabra) => !palabra.includes('.'))
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('');
}

// Dibuja una tarjeta por cada usuario de la lista
function mostrarUsuarios(lista) {
  contenedor.innerHTML = '';

  lista.forEach((usuario) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';
    const color = colores[(usuario.id - 1) % colores.length];

    tarjeta.innerHTML = `
      <div class="avatar" style="background:${color}">${obtenerIniciales(usuario.name)}</div>
      <h2>${usuario.name}</h2>
      <p class="alias">@${usuario.username}</p>
      <ul class="datos">
        <li><span>Email</span>${usuario.email}</li>
        <li><span>Ciudad</span>${usuario.address.city}</li>
        <li><span>Empresa</span>${usuario.company.name}</li>
      </ul>
    `;
    contenedor.appendChild(tarjeta);
  });

  contador.textContent = `${lista.length} de ${usuarios.length} usuarios`;
}

// Petición a la API con Axios + async/await
async function cargarUsuarios() {
  estado.className = 'estado';
  estado.textContent = 'Cargando...';
  contenedor.innerHTML = '';
  contador.textContent = '';

  try {
    const respuesta = await axios.get(URL_API);
    usuarios = respuesta.data;
    estado.textContent = '';
    mostrarUsuarios(usuarios);
  } catch (error) {
    // Si la petición falla, muestro el error y un botón para reintentar
    estado.className = 'estado error';
    estado.innerHTML = `
      <p>No se pudieron cargar los usuarios: ${error.message}</p>
      <button id="reintentar">Reintentar</button>
    `;
    document.getElementById('reintentar').addEventListener('click', cargarUsuarios);
  }
}

// Filtra por nombre o ciudad mientras se escribe
buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase();
  const filtrados = usuarios.filter((usuario) =>
    usuario.name.toLowerCase().includes(texto) ||
    usuario.address.city.toLowerCase().includes(texto)
  );
  mostrarUsuarios(filtrados);
});

cargarUsuarios();
