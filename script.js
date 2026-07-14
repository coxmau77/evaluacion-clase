document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // --- Tema (Claro/Oscuro) ---

  // Cargar tema guardado o usar claro por defecto
  body.classList.add(localStorage.getItem("theme") || "light-mode");

  themeToggle.addEventListener("click", () => {
    const newTheme = body.classList.toggle("dark-mode") ? "dark-mode" : "light-mode";
    localStorage.setItem("theme", newTheme);
  });

  // --- Datos de Evaluaciones ---
  // Cada sección vincula su contenedor HTML con sus tarjetas

  const secciones = [
    {
      containerId: "grid-primer-cuatrimestre",
      items: [
        {
          titulo: "Cuestionario 1: Unidad 0",
          descripcion: "Cuestionario de evaluación sobre los conceptos introductorios.",
          link: "#",
          imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U1",
          estado: "activo",
        },
        {
          titulo: "Cuestionario 2: Unidad 2",
          descripcion: "Evaluación de conocimientos sobre el segundo capítulo de la materia.",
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
        {
          titulo: "Practica de examen 1",
          descripcion: "Examen parcial que abarca las unidades 1 y 2.",
          link: "#",
          imagen: "https://placehold.co/300x300/C15E1B/FFFFFF/png?text=P1",
          estado: "finalizado",
        },
      ],
    },
    {
      containerId: "grid-segundo-cuatrimestre",
      items: [
        {
          titulo: "Cuestionario 3: Unidad 3",
          descripcion: "Cuestionario de evaluación sobre los temas avanzados de la materia.",
          link: "#",
          imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U3",
          estado: "bloqueado",
        },
        {
          titulo: "Cuestionario 4: Unidad 4",
          descripcion: "Evaluación de conocimientos sobre el cuarto capítulo de la materia.",
          link: "#",
          imagen: "https://placehold.co/300x300/2E5428/FFFFFF/png?text=U4",
          estado: "bloqueado",
        },
        {
          titulo: "Evaluación Final",
          descripcion: "Cuestionario integrador de todos los temas vistos en el año.",
          link: "#",
          imagen: "https://placehold.co/300x300/C15E1B/FFFFFF/png?text=Final",
          estado: "bloqueado",
        },
      ],
    },
    {
      containerId: "grid-desafios",
      items: [
        {
          titulo: "Desafío Lógico 1",
          descripcion: "Resolución de problemas con un enfoque lógico y creativo.",
          link: "#",
          imagen: "https://placehold.co/300x300/6d6d6d/FFFFFF/png?text=D1",
          estado: "bloqueado",
        },
        {
          titulo: "Desafío Práctico 1",
          descripcion: "Aplicación de conocimientos en un escenario práctico simulado.",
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
    },
  ];

  // --- Renderizado de Tarjetas ---

  // Una tarjeta es clickeable solo si no está bloqueada ni finalizada
  const createCard = (trabajo) => {
    const clickable = trabajo.estado === "activo";
    const statusClass = trabajo.estado.toLowerCase().replace(" ", "-");
    const wrapperOpen = clickable
      ? `<a href="${trabajo.link}" target="_blank" rel="noopener noreferrer" class="card-link-wrapper">`
      : `<div class="card-link-wrapper">`;
    const wrapperClose = clickable ? `</a>` : `</div>`;

    return `
      ${wrapperOpen}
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
          </div>
        </div>
      ${wrapperClose}
    `;
  };

  const renderCards = (containerId, items) => {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = items.map(createCard).join("");
    }
  };

  // Renderizar todas las secciones
  secciones.forEach(({ containerId, items }) => renderCards(containerId, items));
});
