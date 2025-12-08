document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // --- Lógica para el Tema (Claro/Oscuro) ---

  // Función para aplicar el tema
  const applyTheme = (theme) => {
    body.classList.remove("light-mode", "dark-mode");
    body.classList.add(theme);
  };

  // Cargar el tema guardado o usar el predeterminado
  const savedTheme = localStorage.getItem("theme") || "light-mode";
  applyTheme(savedTheme);

  // Event listener para el botón de cambiar tema
  themeToggle.addEventListener("click", () => {
    const currentTheme = body.classList.contains("dark-mode")
      ? "dark-mode"
      : "light-mode";
    const newTheme = currentTheme === "dark-mode" ? "light-mode" : "dark-mode";

    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });

  // --- Lógica para la Generación Dinámica de Tarjetas ---

  const trabajos = {
    primerCuatrimestre: [
      {
        titulo: "Cuestionario 1: Unidad 0",
        descripcion:
          "Cuestionario de evaluación sobre los conceptos introductorios.",
        link: "#",
        imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U1",
        estado: "finalizado",
      },
      {
        titulo: "Cuestionario 2: Unidad 2",
        descripcion:
          "Evaluación de conocimientos sobre el segundo capítulo de la materia.",
        link: "#",
        imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U2",
        estado: "En proceso",
      },
      {
        titulo: "Evaluación Parcial 1",
        descripcion: "Examen parcial que abarca las unidades 1 y 2.",
        link: "#",
        imagen: "https://placehold.co/300x300/C15E1B/FFFFFF/png?text=P1",
        estado: "bloqueado",
      },
    ],
    segundoCuatrimestre: [
      {
        titulo: "Cuestionario 3: Unidad 3",
        descripcion:
          "Cuestionario de evaluación sobre los temas avanzados de la materia.",
        link: "#",
        imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U3",
        estado: "bloqueado",
      },
      {
        titulo: "Cuestionario 4: Unidad 4",
        descripcion:
          "Evaluación de conocimientos sobre el cuarto capítulo de la materia.",
        link: "#",
        imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U4",
        estado: "bloqueado",
      },
      {
        titulo: "Evaluación Final",
        descripcion:
          "Cuestionario integrador de todos los temas vistos en el año.",
        link: "#",
        imagen: "https://placehold.co/300x300/C15E1B/FFFFFF/png?text=Final",
        estado: "bloqueado",
      },
    ],
    desafiosExtra: [
      {
        titulo: "Desafío Lógico 1",
        descripcion:
          "Resolución de problemas con un enfoque lógico y creativo.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D1",
        estado: "bloqueado",
      },
      {
        titulo: "Desafío Práctico 1",
        descripcion:
          "Aplicación de conocimientos en un escenario práctico simulado.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D2",
        estado: "En proceso",
      },
      {
        titulo: "Desafío de Algoritmos",
        descripcion: "Optimización de algoritmos para mejorar el rendimiento.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D3",
        estado: "finalizado",
      },
      {
        titulo: "Desafío de UI/UX",
        descripcion: "Creación de prototipos de interfaz de usuario.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D4",
        estado: "bloqueado",
      },
      {
        titulo: "Desafío de Bases de Datos",
        descripcion: "Diseño y optimización de esquemas de bases de datos.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D5",
        estado: "En proceso",
      },
      {
        titulo: "Desafío de Seguridad Web",
        descripcion: "Identificación y mitigación de vulnerabilidades web.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D6",
        estado: "bloqueado",
      },
      {
        titulo: "Desafío de Cloud Computing",
        descripcion: "Implementación de servicios en la nube.",
        link: "#",
        imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D7",
        estado: "finalizado",
      },
    ],
  };

  // Función para crear el HTML de una tarjeta
const createCard = (trabajo) => {
  const isClickable =
    trabajo.estado !== "bloqueado" && trabajo.estado !== "finalizado";
  const statusClass = trabajo.estado.toLowerCase().replace(" ", "-");

  // Envolvemos la tarjeta dentro de un <a> solo si es clickeable
  const openTag = isClickable
    ? `<a href="${trabajo.link}" target="_blank" rel="noopener noreferrer" class="card-link-wrapper">`
    : `<div class="card-link-wrapper">`;

  const closeTag = isClickable ? `</a>` : `</div>`;

  return `
    ${openTag}
      <div class="card card-estado-${statusClass}">
          <div class="card-image-container">
              <img src="${trabajo.imagen}" alt="Imagen para ${trabajo.titulo}" class="card-image">
          </div>
          <div class="card-content">
              <div class="card-header">
                  <span class="card-title">${trabajo.titulo}</span>
                  <span class="card-status">${trabajo.estado}</span>
              </div>
              <div class="card-body">
                  <p>${trabajo.descripcion}</p>
              </div>
              <div class="card-footer">
                  <!-- Toda la tarjeta es clickeable si corresponde -->
              </div>
          </div>
      </div>
    ${closeTag}
  `;
};


  // Función para renderizar las tarjetas en un contenedor
  const renderCards = (containerId, trabajos) => {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = trabajos.map(createCard).join("");
    }
  };

  // Renderizar todas las secciones de tarjetas
  renderCards("grid-primer-cuatrimestre", trabajos.primerCuatrimestre);
  renderCards("grid-segundo-cuatrimestre", trabajos.segundoCuatrimestre);
  renderCards("grid-desafios", trabajos.desafiosExtra);
});
