
// ==========================================
// FORGE TRAINING CLUB
// SCRIPT PRINCIPAL
// ==========================================

const categories = [
  {
    id: "hipertrofia",
    name: "Hipertrofia y fuerza",
    short: "FUERZA",
    desc: "Construye músculo y desarrolla fuerza.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85",
    number: "01"
  },
  {
    id: "resistencia",
    name: "Resistencia",
    short: "RESISTENCIA",
    desc: "Sostén el esfuerzo y mejora tu capacidad.",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
    number: "02"
  },
  {
    id: "aerobico",
    name: "Aeróbico",
    short: "AERÓBICO",
    desc: "Mejora tu motor cardiovascular.",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85",
    number: "03"
  },
  {
    id: "hyrox",
    name: "Run Hyrox",
    short: "RUN / HYROX",
    desc: "Corre, empuja, carga y repite.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85",
    number: "04"
  },
  {
    id: "calistenia",
    name: "Calistenia",
    short: "CALISTENIA",
    desc: "Domina tu cuerpo y sus movimientos.",
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=85",
    number: "05"
  },
  {
    id: "funcional",
    name: "Funcional",
    short: "FUNCIONAL",
    desc: "Muévete mejor en todos los planos.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
    number: "06"
  }
];

// ==========================================
// BASE DE DATOS DE ENTRENAMIENTOS
// ==========================================

const workouts = [

  {
    id: 1,
    title: "Torso: fuerza base",
    category: "hipertrofia",
    level: "Intermedio",
    duration: 50,
    equipment: "Barra",
    description: "Sesión enfocada en movimientos compuestos para desarrollar fuerza en pecho, espalda y hombros.",
    image: "https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=900&q=85",
    focus: "Pecho · Espalda · Hombro",
    exercises: [
      ["Press de banca", "4 series · 6-8 reps", "90-120 s"],
      ["Remo con barra", "4 series · 8-10 reps", "90 s"],
      ["Press militar", "3 series · 8 reps", "75 s"],
      ["Jalón al pecho", "3 series · 10-12 reps", "60 s"],
      ["Elevaciones laterales", "3 series · 12-15 reps", "45 s"]
    ]
  },

  {
    id: 2,
    title: "Pierna e hipertrofia",
    category: "hipertrofia",
    level: "Avanzado",
    duration: 55,
    equipment: "Mancuernas",
    description: "Trabajo de tren inferior con énfasis en cuádriceps, glúteos e isquiotibiales.",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=85",
    focus: "Cuádriceps · Glúteo · Femoral",
    exercises: [
      ["Sentadilla goblet", "4 series · 10 reps", "75 s"],
      ["Peso muerto rumano", "4 series · 10 reps", "90 s"],
      ["Desplante hacia atrás", "3 series · 10 por pierna", "60 s"],
      ["Hip thrust", "3 series · 12 reps", "60 s"],
      ["Elevación de pantorrilla", "3 series · 15 reps", "45 s"]
    ]
  },

  {
    id: 3,
    title: "Full body con mancuernas",
    category: "hipertrofia",
    level: "Principiante",
    duration: 35,
    equipment: "Mancuernas",
    description: "Una sesión completa para aprender patrones básicos y trabajar todo el cuerpo.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
    focus: "Cuerpo completo",
    exercises: [
      ["Sentadilla goblet", "3 series · 12 reps", "60 s"],
      ["Press de pecho", "3 series · 10 reps", "60 s"],
      ["Remo a una mano", "3 series · 10 por lado", "45 s"],
      ["Peso muerto rumano", "3 series · 12 reps", "60 s"],
      ["Plancha", "3 series · 30 s", "30 s"]
    ]
  },

  {
    id: 4,
    title: "Circuito muscular 40/20",
    category: "resistencia",
    level: "Intermedio",
    duration: 30,
    equipment: "Kettlebell",
    description: "Circuito por intervalos para mantener la calidad del movimiento bajo fatiga.",
    image: "https://images.unsplash.com/photo-1517838277536-fc5a4b6b8b7b?auto=format&fit=crop&w=900&q=85",
    focus: "Resistencia muscular",
    exercises: [
      ["Kettlebell swing", "40 segundos de trabajo", "20 s"],
      ["Push ups", "40 segundos de trabajo", "20 s"],
      ["Goblet squat", "40 segundos de trabajo", "20 s"],
      ["Remo renegado", "40 segundos de trabajo", "20 s"],
      ["Mountain climbers", "40 segundos de trabajo", "20 s"]
    ]
  },

  {
    id: 5,
    title: "AMRAP full body",
    category: "resistencia",
    level: "Avanzado",
    duration: 25,
    equipment: "Sin equipo",
    description: "Completa tantas rondas como puedas en el tiempo indicado, manteniendo un ritmo sostenible.",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85",
    focus: "Cuerpo completo",
    exercises: [
      ["Burpees", "8 repeticiones", "Continúa"],
      ["Sentadillas", "15 repeticiones", "Continúa"],
      ["Push ups", "10 repeticiones", "Continúa"],
      ["Abdominales", "20 repeticiones", "Continúa"]
    ]
  },

  {
    id: 6,
    title: "Intervalos en bicicleta",
    category: "aerobico",
    level: "Principiante",
    duration: 30,
    equipment: "Bicicleta",
    description: "Alterna tramos cómodos con esfuerzos controlados para construir base aeróbica.",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
    focus: "Capacidad aeróbica",
    exercises: [
      ["Calentamiento", "5 min suave", "—"],
      ["Intervalo moderado", "5 × 3 min", "2 min suave entre bloques"],
      ["Vuelta a la calma", "5 min suave", "—"]
    ]
  },

  {
    id: 7,
    title: "Carrera zona 2",
    category: "aerobico",
    level: "Principiante",
    duration: 40,
    equipment: "Caminadora",
    description: "Rodaje continuo a intensidad cómoda. Debes poder mantener una conversación sin jadear.",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85",
    focus: "Base cardiovascular",
    exercises: [
      ["Trote suave", "5 min", "Calentamiento"],
      ["Carrera zona 2", "30 min", "Ritmo conversacional"],
      ["Caminar", "5 min", "Vuelta a la calma"]
    ]
  },

  {
    id: 8,
    title: "Hyrox race simulation",
    category: "hyrox",
    level: "Avanzado",
    duration: 60,
    equipment: "Caminadora",
    description: "Simulación por bloques que combina carrera y estaciones funcionales. Ajusta las distancias a tu nivel.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85",
    focus: "Running · Fuerza · Transiciones",
    exercises: [
      ["Carrera", "800 m", "Ritmo controlado"],
      ["Burpee broad jumps", "20 m", "Técnica constante"],
      ["Carrera", "800 m", "Ritmo controlado"],
      ["Farmer carry", "100 m", "Carga moderada"],
      ["Carrera", "800 m", "Ritmo controlado"],
      ["Wall balls", "30 reps", "Series cortas si hace falta"]
    ]
  },

  {
    id: 9,
    title: "Running + fuerza de piernas",
    category: "hyrox",
    level: "Intermedio",
    duration: 45,
    equipment: "Caminadora",
    description: "Entrena las piernas para correr después de acumular fatiga muscular.",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85",
    focus: "Running · Pierna",
    exercises: [
      ["Trote", "1 km", "Ritmo suave"],
      ["Sentadilla goblet", "20 reps", "Carga moderada"],
      ["Trote", "1 km", "Ritmo constante"],
      ["Desplantes caminando", "20 pasos", "Controlados"],
      ["Trote", "1 km", "Ritmo constante"]
    ]
  },

  {
    id: 10,
    title: "Calistenia: nivel inicial",
    category: "calistenia",
    level: "Principiante",
    duration: 25,
    equipment: "Sin equipo",
    description: "Domina los patrones básicos con tu propio peso y construye una base sólida.",
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=85",
    focus: "Empuje · Core · Pierna",
    exercises: [
      ["Push ups inclinadas", "3 × 8-10 reps", "60 s"],
      ["Sentadilla libre", "3 × 15 reps", "45 s"],
      ["Plancha", "3 × 20-30 s", "45 s"],
      ["Puente de glúteo", "3 × 15 reps", "45 s"]
    ]
  },

  {
    id: 11,
    title: "Dominadas y control corporal",
    category: "calistenia",
    level: "Avanzado",
    duration: 35,
    equipment: "Barra",
    description: "Sesión para mejorar fuerza relativa, control escapular y estabilidad del core.",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85",
    focus: "Espalda · Core",
    exercises: [
      ["Scapular pull ups", "3 × 8 reps", "45 s"],
      ["Dominadas", "4 × 5 reps", "90 s"],
      ["Fondos", "3 × 8 reps", "75 s"],
      ["Hollow hold", "3 × 25 s", "45 s"]
    ]
  },

  {
    id: 12,
    title: "Funcional: potencia y core",
    category: "funcional",
    level: "Intermedio",
    duration: 35,
    equipment: "Kettlebell",
    description: "Movimientos multiarticulares para trabajar coordinación, potencia y estabilidad.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
    focus: "Potencia · Core · Coordinación",
    exercises: [
      ["Kettlebell clean", "3 × 8 por lado", "60 s"],
      ["Thruster", "3 × 10 reps", "60 s"],
      ["Bear crawl", "3 × 20 m", "45 s"],
      ["Russian twist", "3 × 20 reps", "45 s"],
      ["Swing", "3 × 15 reps", "60 s"]
    ]
  },

  {
    id: 13,
    title: "EMOM funcional 20'",
    category: "funcional",
    level: "Avanzado",
    duration: 20,
    equipment: "Mancuernas",
    description: "Cinco estaciones que se repiten durante cuatro vueltas. Inicia cada minuto con el ejercicio asignado.",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
    focus: "Full body · Condición",
    exercises: [
      ["Minuto 1 · Devil press", "8 reps", "Descansa el tiempo restante"],
      ["Minuto 2 · Goblet squat", "12 reps", "Descansa el tiempo restante"],
      ["Minuto 3 · Push ups", "12 reps", "Descansa el tiempo restante"],
      ["Minuto 4 · Remo", "10 reps", "Descansa el tiempo restante"],
      ["Minuto 5 · Burpees", "8 reps", "Descansa el tiempo restante"]
    ]
  }

];

// ==========================================
// ELEMENTOS DE LA PÁGINA
// ==========================================

const categoryGrid = document.getElementById("categoryGrid");
const workoutGrid = document.getElementById("workoutGrid");

const searchInput = document.getElementById("searchInput");
const levelFilter = document.getElementById("levelFilter");
const durationFilter = document.getElementById("durationFilter");
const equipmentFilter = document.getElementById("equipmentFilter");

let selectedCategory = "";

let favorites = JSON.parse(
  localStorage.getItem("forgeFavorites") || "[]"
);

let currentWorkout = null;

let timerSeconds = 0;
let timerInterval = null;
let timerRunning = false;

// ==========================================
// MOSTRAR CATEGORÍAS
// ==========================================

function renderCategories() {

  categoryGrid.innerHTML = categories.map(category => `
    <article
      class="category-card"
      data-category="${category.id}"
      tabindex="0"
      role="button"
    >

      <img src="${category.image}"
           alt="${category.name}"
           loading="lazy">

      <span class="category-arrow">↗</span>

      <div class="category-info">

        <span class="category-number">
          ${category.number} / CATEGORY
        </span>

        <h3>${category.name.toUpperCase()}</h3>

        <p>${category.desc}</p>

      </div>

    </article>
  `).join("");

  categoryGrid.querySelectorAll(".category-card").forEach(card => {

    const action = () => {

      selectedCategory = card.dataset.category;

      document.getElementById("activeCategoryLabel").textContent =
        categories.find(c => c.id === selectedCategory).name.toUpperCase();

      renderWorkouts();

      document.getElementById("biblioteca").scrollIntoView({
        behavior: "smooth"
      });

    };

    card.addEventListener("click", action);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        action();
      }
    });

  });

}

// ==========================================
// MOSTRAR ENTRENAMIENTOS Y APLICAR FILTROS
// ==========================================

function renderWorkouts() {

  const term = searchInput.value.trim().toLowerCase();

  const level = levelFilter.value;
  const duration = Number(durationFilter.value);
  const equipment = equipmentFilter.value;

  const filtered = workouts.filter(workout => {

    const categoryOk =
      !selectedCategory || workout.category === selectedCategory;

    const searchOk =
      !term ||
      [
        workout.title,
        workout.description,
        workout.focus,
        workout.equipment,
        workout.level,
        ...workout.exercises.map(exercise => exercise[0])
      ].join(" ").toLowerCase().includes(term);

    return (
      categoryOk &&
      searchOk &&
      (!level || workout.level === level) &&
      (!duration || workout.duration <= duration) &&
      (!equipment || workout.equipment === equipment)
    );

  });

  document.getElementById("resultCount").textContent =
    `${filtered.length} ENTRENAMIENTO${filtered.length === 1 ? "" : "S"}`;

  workoutGrid.innerHTML = filtered.map(workout => `

    <article
      class="workout-card"
      data-id="${workout.id}"
      tabindex="0"
      role="button"
    >

      <div class="workout-thumb">

        <img
          src="${workout.image}"
          alt="${workout.title}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80'"
        >

        <span class="level-pill">
          ${workout.level.toUpperCase()}
        </span>

        <span class="duration-pill">
          ${workout.duration} MIN
        </span>

      </div>

      <div class="card-body">

        <span class="card-category">
          ${categoryName(workout.category)}
        </span>

        <h3>${workout.title}</h3>

        <p>${workout.description}</p>

        <div class="card-footer">
          <span>
            ${workout.equipment.toUpperCase()} ·
            ${workout.focus.toUpperCase()}
          </span>

          <span>↗</span>
        </div>

      </div>

    </article>

  `).join("");

  document.getElementById("emptyState").classList.toggle(
    "hidden",
    filtered.length !== 0
  );

  workoutGrid.classList.toggle("hidden", filtered.length === 0);

  workoutGrid.querySelectorAll(".workout-card").forEach(card => {

    const open = () => openWorkout(Number(card.dataset.id));

    card.addEventListener("click", open);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter") open();
    });

  });

  updateFavorites();

}

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function categoryName(id) {

  return categories.find(category => category.id === id)?.short || id.toUpperCase();

}

function updateFavorites() {

  document.getElementById("favoriteCount").textContent =
    favorites.length;

}

function saveFavorites() {

  localStorage.setItem(
    "forgeFavorites",
    JSON.stringify(favorites)
  );

  updateFavorites();

}

// ==========================================
// ABRIR INFORMACIÓN DE ENTRENAMIENTO
// ==========================================

function openWorkout(id) {

  currentWorkout = workouts.find(workout => workout.id === id);

  if (!currentWorkout) return;

  document.getElementById("modalImage").style.backgroundImage =
    `url("${currentWorkout.image}")`;

  document.getElementById("modalCategory").textContent =
    categoryName(currentWorkout.category);

  document.getElementById("modalMeta").textContent =
    `${currentWorkout.level.toUpperCase()} / ${currentWorkout.duration} MIN / ${currentWorkout.equipment.toUpperCase()}`;

  document.getElementById("modalTitle").textContent =
    currentWorkout.title;

  document.getElementById("modalDescription").textContent =
    currentWorkout.description;

  document.getElementById("exerciseSummary").textContent =
    `${currentWorkout.exercises.length} EJERCICIOS`;

  document.getElementById("exerciseList").innerHTML =
    currentWorkout.exercises.map((exercise, index) => `

      <div class="exercise-row">

        <span class="exercise-num">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <strong>${exercise[0]}</strong>
          <small>${exercise[1]}</small>
        </div>

        <span>
          ${exercise[2]}

          <br>

          <a
            class="demo-link"
            href="https://www.youtube.com/results?search_query=${encodeURIComponent(exercise[0] + " técnica ejercicio")}"
            target="_blank"
            rel="noopener"
          >
            VER VIDEO ↗
          </a>
        </span>

      </div>

    `).join("");

  const favoriteButton = document.getElementById("modalFavorite");

  favoriteButton.textContent =
    favorites.includes(id) ? "★ GUARDADO" : "☆ GUARDAR";

  document.getElementById("workoutModal").classList.remove("hidden");

  document.body.style.overflow = "hidden";

}

// ==========================================
// CERRAR INFORMACIÓN DEL ENTRENAMIENTO
// ==========================================

function closeWorkout() {

  document.getElementById("workoutModal").classList.add("hidden");

  document.body.style.overflow = "";

}

// ==========================================
// CRONÓMETRO DE ENTRENAMIENTO
// ==========================================

function openPlayer() {

  if (!currentWorkout) return;

  closeWorkout();

  timerSeconds = 0;

  updateTimer();

  document.getElementById("playerTitle").textContent =
    currentWorkout.title;

  document.getElementById("playerModal").classList.remove("hidden");

  document.body.style.overflow = "hidden";

}

function updateTimer() {

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  document.getElementById("timerDisplay").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}

function stopTimer() {

  clearInterval(timerInterval);

  timerInterval = null;

  timerRunning = false;

  document.getElementById("timerStart").textContent = "INICIAR";

}

function closePlayer() {

  stopTimer();

  document.getElementById("playerModal").classList.add("hidden");

  document.body.style.overflow = "";

}

// ==========================================
// BUSCADOR Y FILTROS
// ==========================================

[searchInput, levelFilter, durationFilter, equipmentFilter].forEach(element => {

  element.addEventListener(
    element === searchInput ? "input" : "change",
    renderWorkouts
  );

});

// LIMPIAR FILTROS

document.getElementById("clearFilters").addEventListener("click", () => {

  searchInput.value = "";
  levelFilter.value = "";
  durationFilter.value = "";
  equipmentFilter.value = "";

  selectedCategory = "";

  document.getElementById("activeCategoryLabel").textContent =
    "MOSTRANDO TODO";

  renderWorkouts();

});

document.getElementById("resetEmpty").addEventListener("click", () => {

  document.getElementById("clearFilters").click();

});

// ==========================================
// FAVORITOS
// ==========================================

document.getElementById("modalFavorite").addEventListener("click", () => {

  if (!currentWorkout) return;

  if (favorites.includes(currentWorkout.id)) {

    favorites = favorites.filter(id => id !== currentWorkout.id);

  } else {

    favorites.push(currentWorkout.id);

  }

  saveFavorites();

  document.getElementById("modalFavorite").textContent =
    favorites.includes(currentWorkout.id) ? "★ GUARDADO" : "☆ GUARDAR";

});

// MOSTRAR FAVORITOS

document.getElementById("showFavorites").addEventListener("click", () => {

  selectedCategory = "";

  searchInput.value = "";
  levelFilter.value = "";
  durationFilter.value = "";
  equipmentFilter.value = "";

  const ids = new Set(favorites);

  const original = workouts.filter(workout => ids.has(workout.id));

  document.getElementById("activeCategoryLabel").textContent =
    "MIS FAVORITOS";

  document.getElementById("resultCount").textContent =
    `${original.length} FAVORITOS`;

  workoutGrid.innerHTML = original.map(workout => `

    <article class="workout-card" data-id="${workout.id}" tabindex="0">

      <div class="workout-thumb">

        <img src="${workout.image}" alt="${workout.title}">

        <span class="level-pill">${workout.level.toUpperCase()}</span>

        <span class="duration-pill">${workout.duration} MIN</span>

      </div>

      <div class="card-body">

        <span class="card-category">
          ${categoryName(workout.category)}
        </span>

        <h3>${workout.title}</h3>

        <p>${workout.description}</p>

        <div class="card-footer">
          <span>${workout.equipment.toUpperCase()}</span>
          <span>↗</span>
        </div>

      </div>

    </article>

  `).join("");

  document.getElementById("emptyState").classList.toggle(
    "hidden",
    original.length !== 0
  );

  workoutGrid.classList.toggle("hidden", original.length === 0);

  workoutGrid.querySelectorAll(".workout-card").forEach(card => {

    card.addEventListener("click", () => {
      openWorkout(Number(card.dataset.id));
    });

  });

  document.getElementById("biblioteca").scrollIntoView({
    behavior: "smooth"
  });

});

// ==========================================
// BOTONES DE ENTRENAMIENTO
// ==========================================

document.getElementById("startWorkout").addEventListener("click", openPlayer);

document.getElementById("closeModal").addEventListener("click", closeWorkout);

document.getElementById("closePlayer").addEventListener("click", closePlayer);

document.getElementById("workoutModal").addEventListener("click", event => {

  if (event.target.id === "workoutModal") {
    closeWorkout();
  }

});

document.getElementById("playerModal").addEventListener("click", event => {

  if (event.target.id === "playerModal") {
    closePlayer();
  }

});

// ==========================================
// INICIAR, PAUSAR Y REINICIAR CRONÓMETRO
// ==========================================

document.getElementById("timerStart").addEventListener("click", () => {

  if (timerRunning) {

    stopTimer();

    return;

  }

  timerRunning = true;

  document.getElementById("timerStart").textContent = "PAUSAR";

  timerInterval = setInterval(() => {

    timerSeconds++;

    updateTimer();

  }, 1000);

});

document.getElementById("timerReset").addEventListener("click", () => {

  stopTimer();

  timerSeconds = 0;

  updateTimer();

});

// ==========================================
// ATAJOS DE TECLADO
// ==========================================

document.addEventListener("keydown", event => {

  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {

    event.preventDefault();

    searchInput.focus();

  }

  if (event.key === "Escape") {

    closeWorkout();

    closePlayer();

  }

});

// ==========================================
// INICIAR LA PÁGINA
// ==========================================

renderCategories();

renderWorkouts();
