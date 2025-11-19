let peliculas = [];

document.addEventListener("DOMContentLoaded", () => {
  const URL = "https://japceibal.github.io/japflix_api/movies-data.json";

  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const lista = document.getElementById("lista");
  const sugerencias = document.getElementById("sugerencias");

  // Elementos del offcanvas
  const tituloPelicula = document.getElementById("tituloPelicula");
  const descripcionPelicula = document.getElementById("descripcionPelicula");
  const generosPelicula = document.getElementById("generosPelicula");
  const anioPelicula = document.getElementById("anioPelicula");
  const duracionPelicula = document.getElementById("duracionPelicula");
  const presupuestoPelicula = document.getElementById("presupuestoPelicula");
  const gananciasPelicula = document.getElementById("gananciasPelicula");

  // Cargar JSON
  fetch(URL)
    .then(res => res.json())
    .then(data => {
      peliculas = data;
    })
    .catch(err => console.error("Error al cargar las películas:", err));

  // Estrellas
  function getStars(vote) {
    const stars = Math.round(vote / 2);
    let html = "";
    for (let i = 1; i <= 5; i++) {
      html += i <= stars
        ? '<i class="fa fa-star text-warning"></i>'
        : '<i class="fa fa-star-o text-warning"></i>';
    }
    return html;
  }

  // Buscar películas al hacer click en "Buscar"
  btnBuscar.addEventListener("click", () => {
    const busqueda = inputBuscar.value.trim().toLowerCase();
    lista.innerHTML = "";
    if (busqueda === "") return;

    const resultado = peliculas.filter(p => {
      const genresText = p.genres.map(g => g.name).join(", ");
      return (
        p.title.toLowerCase().includes(busqueda) ||
        genresText.toLowerCase().includes(busqueda) ||
        (p.tagline && p.tagline.toLowerCase().includes(busqueda)) ||
        p.overview.toLowerCase().includes(busqueda)
      );
    });

    resultado.forEach(movie => {
      const li = document.createElement("li");
      li.classList.add("list-group-item", "list-group-item-action", "bg-dark", "text-white");
      li.innerHTML = `
        <h5>${movie.title}</h5>
        <p><em>${movie.tagline || "Sin tagline"}</em></p>
        <p>${getStars(movie.vote_average)}</p>
      `;
      li.addEventListener("click", () => mostrarDetalle(movie));
      lista.appendChild(li);
    });
  });

  // Sugerencias en tiempo real
  inputBuscar.addEventListener("input", () => {
    const texto = inputBuscar.value.toLowerCase().trim();
    sugerencias.innerHTML = "";
    if (texto.length === 0) return;

    const coincidencias = peliculas
      .filter(p => p.title.toLowerCase().includes(texto))
      .slice(0, 5);

    coincidencias.forEach(p => {
      const li = document.createElement("li");
      li.classList.add("dropdown-item");
      li.textContent = p.title;
      li.addEventListener("click", () => {
        inputBuscar.value = p.title;
        sugerencias.innerHTML = "";
      });
      sugerencias.appendChild(li);
    });

    if (coincidencias.length > 0) {
      inputBuscar.setAttribute("data-bs-toggle", "dropdown");
    } else {
      inputBuscar.removeAttribute("data-bs-toggle");
    }
  });

  // Offcanvas
  function mostrarDetalle(movie) {
    tituloPelicula.textContent = movie.title;
    descripcionPelicula.textContent = movie.overview;
    generosPelicula.textContent = movie.genres.map(g => g.name).join(", ");
    anioPelicula.textContent = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
    duracionPelicula.textContent = movie.runtime || "N/A";
    presupuestoPelicula.textContent = movie.budget.toLocaleString("en-US");
    gananciasPelicula.textContent = movie.revenue.toLocaleString("en-US");

    const offcanvas = new bootstrap.Offcanvas(document.getElementById("offcanvasPelicula"));
    offcanvas.show();
  }
});
