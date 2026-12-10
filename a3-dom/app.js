const { createApp } = Vue;

createApp({
  data() {
    return {
      peliculas: [],          // array que se llena con la API
      busqueda: "",
      cargando: true,
      error: "",
      nueva: { titulo: "", director: "", anio: "", puntuacion: "" },
      errores: [],
      mensaje: null,
      campos: [
        { id: "titulo", label: "Título", tipo: "text" },
        { id: "director", label: "Director", tipo: "text" },
        { id: "anio", label: "Año", tipo: "number" },
        { id: "puntuacion", label: "Puntuación (0-100)", tipo: "number" }
      ]
    };
  },

  // Buscador: se recalcula cada vez que cambia "busqueda"
  computed: {
    filtradas() {
      const texto = this.busqueda.toLowerCase().trim();
      return this.peliculas.filter(p =>
        (p.titulo + " " + p.director).toLowerCase().includes(texto));
    }
  },

  methods: {
    // Formulario: valida campos vacíos y agrega la tarjeta sin recargar
    agregar() {
      this.errores = Object.keys(this.nueva).filter(k => String(this.nueva[k]).trim() === "");
      if (this.errores.length) {
        this.mensaje = { ok: false, texto: "⚠ Completa todos los campos antes de agregar." };
        return;
      }
      this.peliculas.unshift({ id: Date.now(), ...this.nueva });
      this.mensaje = { ok: true, texto: `✔ "${this.nueva.titulo}" se agregó al catálogo.` };
      this.nueva = { titulo: "", director: "", anio: "", puntuacion: "" };
    }
  },

  // Al cargar la página, pide las películas a la API
  async mounted() {
    try {
      const res = await fetch("https://ghibliapi.vercel.app/films");
      const datos = await res.json();
      this.peliculas = datos.map(f => ({
        id: f.id, titulo: f.title, director: f.director,
        anio: f.release_date, puntuacion: f.rt_score, imagen: f.image
      }));
    } catch {
      this.error = "No se pudo cargar la API. Revisa tu conexión.";
    } finally {
      this.cargando = false;
    }
  }
}).mount("#app");
