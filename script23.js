
/* =========================================
   FORGE TRAINING CLUB
   VERSION 2.0 - 18 RUTINAS COMPLETAS
========================================= */

// IMÁGENES ILUSTRATIVAS DE ENTRENAMIENTO
const photos = [
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=700&q=85"
];

const categories = [
  {
    id: "hipertrofia",
    name: "Hipertrofia y fuerza",
    short: "FUERZA",
    desc: "Construye músculo y desarrolla fuerza.",
    image: photos[1],
    number: "01"
  },
  {
    id: "resistencia",
    name: "Resistencia",
    short: "RESISTENCIA",
    desc: "Mejora tu capacidad de trabajo.",
    image: photos[4],
    number: "02"
  },
  {
    id: "aerobico",
    name: "Aeróbico",
    short: "AERÓBICO",
    desc: "Desarrolla tu motor cardiovascular.",
    image: photos[5],
    number: "03"
  },
  {
    id: "hyrox",
    name: "Run Hyrox",
    short: "RUN / HYROX",
    desc: "Corre, carga y mejora tus transiciones.",
    image: photos[6],
    number: "04"
  },
  {
    id: "calistenia",
    name: "Calistenia",
    short: "CALISTENIA",
    desc: "Domina tu cuerpo y sus movimientos.",
    image: photos[7],
    number: "05"
  },
  {
    id: "funcional",
    name: "Funcional",
    short: "FUNCIONAL",
    desc: "Desarrolla coordinación y potencia.",
    image: photos[0],
    number: "06"
  }
];

// FORMATO DE CADA EJERCICIO:
// [nombre, series/repeticiones, descanso, imagen]

const ex = (name, prescription, rest, image = 0) => ({
  name,
  prescription,
  rest,
  image: photos[image]
});

// CONSTRUCTOR DE RUTINAS
function routine(id, category, title, level, duration, equipment, focus, description, cover, warmup, main, cooldown) {
  return {
    id, category, title, level, duration, equipment,
    focus, description, image: photos[cover],
    warmup, main, cooldown
  };
}

// =========================================
// BASE DE DATOS: 18 ENTRENAMIENTOS
// =========================================

const workouts = [

  // HIPERTROFIA Y FUERZA

  routine(1, "hipertrofia", "Pecho y tríceps", "Intermedio", 55, "Barra y mancuernas",
    "Pecho · Tríceps",
    "Sesión enfocada en hipertrofia del tren superior, utilizando ejercicios compuestos y accesorios.",
    1,
    [
      ex("Movilidad de hombros", "2 × 30 segundos", "Sin descanso", 0),
      ex("Push ups controladas", "2 × 10 reps", "30 segundos", 7),
      ex("Press con poco peso", "2 × 15 reps", "30 segundos", 2)
    ],
    [
      ex("Press de banca", "4 × 8-10 reps", "90 segundos", 2),
      ex("Press inclinado con mancuernas", "3 × 10-12 reps", "75 segundos", 1),
      ex("Aperturas con mancuernas", "3 × 12 reps", "60 segundos", 2),
      ex("Extensión de tríceps en polea", "3 × 12 reps", "60 segundos", 0),
      ex("Copa de tríceps", "3 × 12 reps", "60 segundos", 1)
    ],
    [
      ex("Estiramiento de pecho", "2 × 30 segundos", "Sin descanso", 2),
      ex("Estiramiento de tríceps", "2 × 30 segundos por brazo", "Sin descanso", 0),
      ex("Movilidad de hombros", "2 × 30 segundos", "Sin descanso", 0)
    ]
  ),

  routine(2, "hipertrofia", "Espalda y bíceps", "Intermedio", 55, "Barra y mancuernas",
    "Espalda · Bíceps",
    "Desarrolla fuerza de tracción y volumen muscular en espalda y brazos.",
    2,
    [
      ex("Rotaciones de hombro", "2 × 15 reps", "Sin descanso", 0),
      ex("Remo ligero", "2 × 15 reps", "30 segundos", 2),
      ex("Curl ligero", "2 × 12 reps", "30 segundos", 1)
    ],
    [
      ex("Remo con barra", "4 × 8-10 reps", "90 segundos", 2),
      ex("Jalón al pecho", "3 × 10-12 reps", "75 segundos", 0),
      ex("Remo con mancuerna", "3 × 10 por lado", "60 segundos", 1),
      ex("Curl de bíceps", "3 × 12 reps", "60 segundos", 1),
      ex("Curl martillo", "3 × 12 reps", "60 segundos", 1)
    ],
    [
      ex("Estiramiento de dorsales", "2 × 30 segundos", "Sin descanso", 2),
      ex("Estiramiento de bíceps", "2 × 30 segundos", "Sin descanso", 1),
      ex("Movilidad de espalda", "2 × 30 segundos", "Sin descanso", 0)
    ]
  ),

  routine(3, "hipertrofia", "Pierna completa", "Avanzado", 60, "Barra y mancuernas",
    "Cuádriceps · Glúteo · Femoral",
    "Entrenamiento de tren inferior con trabajo de fuerza e hipertrofia.",
    3,
    [
      ex("Movilidad de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Sentadillas sin peso", "2 × 15 reps", "30 segundos", 3),
      ex("Puente de glúteo", "2 × 15 reps", "30 segundos", 0)
    ],
    [
      ex("Sentadilla con barra", "4 × 8 reps", "120 segundos", 3),
      ex("Peso muerto rumano", "4 × 10 reps", "90 segundos", 1),
      ex("Desplante con mancuernas", "3 × 10 por pierna", "75 segundos", 3),
      ex("Hip thrust", "3 × 12 reps", "75 segundos", 3),
      ex("Elevación de pantorrillas", "3 × 15 reps", "45 segundos", 3)
    ],
    [
      ex("Estiramiento de cuádriceps", "2 × 30 segundos por pierna", "Sin descanso", 3),
      ex("Estiramiento de femoral", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de glúteo", "2 × 30 segundos", "Sin descanso", 0)
    ]
  ),

  // RESISTENCIA

  routine(4, "resistencia", "Full body AMRAP", "Intermedio", 35, "Sin equipo",
    "Resistencia muscular",
    "Completa tantas rondas como puedas con buena técnica y ritmo constante.",
    0,
    [
      ex("Jumping jacks", "2 × 30 segundos", "15 segundos", 0),
      ex("Sentadillas libres", "2 × 15 reps", "20 segundos", 3),
      ex("Movilidad de brazos", "2 × 30 segundos", "Sin descanso", 0)
    ],
    [
      ex("Burpees", "10 reps", "Según ritmo", 7),
      ex("Sentadillas", "15 reps", "Según ritmo", 3),
      ex("Push ups", "10 reps", "Según ritmo", 7),
      ex("Mountain climbers", "20 reps", "Según ritmo", 4),
      ex("Abdominales", "20 reps", "Según ritmo", 0)
    ],
    [
      ex("Caminata suave", "2 minutos", "—", 5),
      ex("Estiramiento de piernas", "2 × 30 segundos", "Sin descanso", 3),
      ex("Respiración controlada", "2 minutos", "—", 0)
    ]
  ),

  routine(5, "resistencia", "Circuito con mancuernas", "Intermedio", 40, "Mancuernas",
    "Fuerza · Resistencia",
    "Circuito de cuerpo completo para mantener el trabajo muscular durante varias rondas.",
    1,
    [
      ex("Movilidad de hombros", "2 × 30 segundos", "Sin descanso", 0),
      ex("Sentadillas sin peso", "2 × 15 reps", "30 segundos", 3),
      ex("Bisagra de cadera", "2 × 12 reps", "30 segundos", 3)
    ],
    [
      ex("Thrusters", "12 reps", "30 segundos", 1),
      ex("Remo inclinado", "12 reps", "30 segundos", 2),
      ex("Peso muerto con mancuernas", "15 reps", "30 segundos", 1),
      ex("Push press", "10 reps", "30 segundos", 1),
      ex("Desplantes alternados", "12 reps por pierna", "90 segundos al terminar la ronda", 3)
    ],
    [
      ex("Estiramiento de hombros", "2 × 30 segundos", "Sin descanso", 0),
      ex("Estiramiento de cuádriceps", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de espalda", "2 × 30 segundos", "Sin descanso", 2)
    ]
  ),

  routine(6, "resistencia", "Resistencia muscular 40/20", "Avanzado", 30, "Kettlebell",
    "Full body · Capacidad de trabajo",
    "Entrenamiento por intervalos: 40 segundos de trabajo y 20 segundos de descanso.",
    4,
    [
      ex("Trote en el lugar", "2 × 30 segundos", "15 segundos", 4),
      ex("Movilidad de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Sentadillas", "2 × 12 reps", "30 segundos", 3)
    ],
    [
      ex("Kettlebell swing", "40 segundos", "20 segundos", 1),
      ex("Goblet squat", "40 segundos", "20 segundos", 3),
      ex("Push ups", "40 segundos", "20 segundos", 7),
      ex("Remo con kettlebell", "40 segundos", "20 segundos", 1),
      ex("Mountain climbers", "40 segundos", "90 segundos al terminar la ronda", 4)
    ],
    [
      ex("Caminata suave", "2 minutos", "—", 5),
      ex("Estiramiento de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Respiración profunda", "2 minutos", "—", 0)
    ]
  ),

  // AERÓBICO

  routine(7, "aerobico", "Carrera zona 2", "Principiante", 40, "Caminadora o espacio abierto",
    "Base aeróbica",
    "Rodaje continuo a una intensidad cómoda que permita mantener una conversación.",
    5,
    [
      ex("Caminata progresiva", "3 minutos", "—", 5),
      ex("Movilidad de tobillos", "2 × 15 reps", "Sin descanso", 5),
      ex("Trote suave", "2 minutos", "—", 5)
    ],
    [
      ex("Carrera suave", "25 minutos", "Continuo", 5),
      ex("Mantener zona 2", "Intensidad conversacional", "Continuo", 4),
      ex("Control de respiración", "Durante toda la carrera", "—", 5)
    ],
    [
      ex("Caminar", "3 minutos", "—", 5),
      ex("Estiramiento de pantorrilla", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de femoral", "2 × 30 segundos", "Sin descanso", 3)
    ]
  ),

  routine(8, "aerobico", "Intervalos de carrera", "Intermedio", 35, "Caminadora",
    "Velocidad · Capacidad cardiovascular",
    "Alterna intervalos rápidos con recuperaciones activas. Ajusta la velocidad a tu condición.",
    5,
    [
      ex("Caminata", "3 minutos", "—", 5),
      ex("Trote suave", "3 minutos", "—", 5),
      ex("Movilidad dinámica", "2 minutos", "—", 3)
    ],
    [
      ex("Carrera rápida controlada", "6 × 2 minutos", "2 minutos de trote suave", 5),
      ex("Carrera de recuperación", "Entre intervalos", "—", 5),
      ex("Último intervalo", "2 minutos", "Ritmo sostenible", 5)
    ],
    [
      ex("Caminata suave", "3 minutos", "—", 5),
      ex("Estiramiento de cuádriceps", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de pantorrilla", "2 × 30 segundos", "Sin descanso", 3)
    ]
  ),

  routine(9, "aerobico", "Cardio de bajo impacto", "Principiante", 30, "Bicicleta",
    "Resistencia cardiovascular",
    "Sesión cardiovascular de bajo impacto, ideal para mejorar la condición aeróbica.",
    4,
    [
      ex("Movilidad articular", "3 minutos", "—", 0),
      ex("Pedaleo suave", "3 minutos", "—", 4),
      ex("Aumento gradual de ritmo", "2 minutos", "—", 4)
    ],
    [
      ex("Bicicleta a ritmo moderado", "15 minutos", "Continuo", 4),
      ex("Aumento de intensidad", "4 × 1 minuto", "2 minutos suaves", 4),
      ex("Pedaleo constante", "3 minutos", "—", 4)
    ],
    [
      ex("Pedaleo suave", "3 minutos", "—", 4),
      ex("Estiramiento de cuádriceps", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de cadera", "2 × 30 segundos", "Sin descanso", 3)
    ]
  ),

  // RUN HYROX

  routine(10, "hyrox", "Hyrox running intervals", "Intermedio", 50, "Caminadora y peso corporal",
    "Running · Transiciones",
    "Mejora tu capacidad de correr después de realizar ejercicios funcionales.",
    5,
    [
      ex("Trote suave", "5 minutos", "—", 5),
      ex("Skipping", "2 × 20 segundos", "20 segundos", 4),
      ex("Desplantes caminando", "2 × 10 pasos", "30 segundos", 3)
    ],
    [
      ex("Carrera", "4 × 800 metros", "2 minutos", 5),
      ex("Burpees", "10 reps después de cada carrera", "30 segundos", 7),
      ex("Farmer carry", "4 × 40 metros", "60 segundos", 1),
      ex("Sentadillas", "3 × 15 reps", "60 segundos", 3)
    ],
    [
      ex("Caminata", "3 minutos", "—", 5),
      ex("Estiramiento de pantorrilla", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de cadera", "2 × 30 segundos", "Sin descanso", 3)
    ]
  ),

  routine(11, "hyrox", "Hyrox power endurance", "Avanzado", 55, "Mancuernas y peso corporal",
    "Potencia · Resistencia · Running",
    "Circuito de carrera y fuerza funcional con transiciones constantes.",
    6,
    [
      ex("Trote suave", "5 minutos", "—", 5),
      ex("Movilidad de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Sentadillas y desplantes", "2 × 10 reps", "30 segundos", 3)
    ],
    [
      ex("Carrera", "600 metros", "Continuar", 5),
      ex("Thrusters", "15 reps", "Continuar", 1),
      ex("Carrera", "600 metros", "Continuar", 5),
      ex("Burpee broad jumps", "15 metros", "Continuar", 7),
      ex("Carrera", "600 metros", "Continuar", 5),
      ex("Farmer carry", "100 metros", "2 minutos al terminar ronda", 1)
    ],
    [
      ex("Caminata", "3 minutos", "—", 5),
      ex("Estiramiento de glúteos", "2 × 30 segundos", "Sin descanso", 3),
      ex("Respiración controlada", "2 minutos", "—", 0)
    ]
  ),

  routine(12, "hyrox", "Hyrox strength stations", "Intermedio", 45, "Mancuernas y kettlebell",
    "Fuerza funcional · Estaciones",
    "Entrena estaciones funcionales para mejorar tu rendimiento en pruebas tipo Hyrox.",
    1,
    [
      ex("Movilidad articular", "3 minutos", "—", 0),
      ex("Trote suave", "4 minutos", "—", 5),
      ex("Sentadillas y bisagras", "2 × 12 reps", "30 segundos", 3)
    ],
    [
      ex("Farmer carry", "4 × 50 metros", "60 segundos", 1),
      ex("Goblet squat", "4 × 15 reps", "60 segundos", 3),
      ex("Kettlebell swing", "4 × 15 reps", "60 segundos", 1),
      ex("Burpees", "3 × 12 reps", "60 segundos", 7),
      ex("Desplantes caminando", "3 × 20 pasos", "60 segundos", 3)
    ],
    [
      ex("Caminata", "3 minutos", "—", 5),
      ex("Estiramiento de piernas", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de espalda", "2 × 30 segundos", "Sin descanso", 2)
    ]
  ),

  // CALISTENIA

  routine(13, "calistenia", "Calistenia principiante", "Principiante", 30, "Sin equipo",
    "Control corporal · Fuerza",
    "Aprende movimientos básicos utilizando únicamente tu peso corporal.",
    7,
    [
      ex("Rotaciones de brazos", "2 × 15 reps", "Sin descanso", 0),
      ex("Sentadillas", "2 × 12 reps", "30 segundos", 3),
      ex("Movilidad de muñecas", "2 × 20 segundos", "Sin descanso", 7)
    ],
    [
      ex("Push ups inclinadas", "3 × 10 reps", "60 segundos", 7),
      ex("Sentadilla libre", "3 × 15 reps", "60 segundos", 3),
      ex("Plancha", "3 × 30 segundos", "45 segundos", 0),
      ex("Puente de glúteos", "3 × 15 reps", "45 segundos", 3),
      ex("Mountain climbers", "3 × 20 reps", "45 segundos", 4)
    ],
    [
      ex("Estiramiento de pecho", "2 × 30 segundos", "Sin descanso", 2),
      ex("Estiramiento de cuádriceps", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de espalda", "2 × 30 segundos", "Sin descanso", 2)
    ]
  ),

  routine(14, "calistenia", "Dominadas y fondos", "Intermedio", 40, "Barra de dominadas",
    "Tracción · Empuje",
    "Desarrolla fuerza relativa y control del tren superior.",
    2,
    [
      ex("Movilidad de hombros", "2 × 15 reps", "Sin descanso", 0),
      ex("Scapular pull ups", "2 × 8 reps", "30 segundos", 2),
      ex("Push ups", "2 × 10 reps", "30 segundos", 7)
    ],
    [
      ex("Dominadas asistidas o libres", "4 × 5-8 reps", "90 segundos", 2),
      ex("Fondos asistidos o libres", "3 × 8 reps", "90 segundos", 7),
      ex("Remo invertido", "3 × 10 reps", "60 segundos", 2),
      ex("Hollow hold", "3 × 25 segundos", "45 segundos", 0),
      ex("Elevación de rodillas", "3 × 12 reps", "45 segundos", 7)
    ],
    [
      ex("Estiramiento de dorsales", "2 × 30 segundos", "Sin descanso", 2),
      ex("Estiramiento de hombros", "2 × 30 segundos", "Sin descanso", 0),
      ex("Estiramiento de muñecas", "2 × 20 segundos", "Sin descanso", 7)
    ]
  ),

  routine(15, "calistenia", "Core y control corporal", "Avanzado", 35, "Sin equipo",
    "Abdomen · Estabilidad",
    "Sesión centrada en la estabilidad, el control del tronco y la fuerza abdominal.",
    7,
    [
      ex("Movilidad de columna", "2 × 30 segundos", "Sin descanso", 0),
      ex("Dead bug", "2 × 10 reps", "30 segundos", 7),
      ex("Plancha ligera", "2 × 20 segundos", "30 segundos", 0)
    ],
    [
      ex("Hollow body hold", "4 × 30 segundos", "45 segundos", 7),
      ex("Elevaciones de piernas", "3 × 12 reps", "60 segundos", 7),
      ex("Plancha lateral", "3 × 30 segundos por lado", "45 segundos", 0),
      ex("Mountain climbers", "3 × 30 reps", "45 segundos", 4),
      ex("Superman hold", "3 × 20 segundos", "45 segundos", 0)
    ],
    [
      ex("Postura del niño", "2 × 30 segundos", "Sin descanso", 0),
      ex("Estiramiento de abdomen", "2 × 30 segundos", "Sin descanso", 0),
      ex("Rotación suave de columna", "2 × 30 segundos", "Sin descanso", 0)
    ]
  ),

  // FUNCIONAL

  routine(16, "funcional", "Full body funcional", "Intermedio", 40, "Mancuernas",
    "Coordinación · Fuerza · Core",
    "Combina movimientos multiarticulares para desarrollar capacidades físicas generales.",
    0,
    [
      ex("Jumping jacks", "2 × 30 segundos", "20 segundos", 4),
      ex("Movilidad de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Sentadillas", "2 × 12 reps", "30 segundos", 3)
    ],
    [
      ex("Thrusters", "3 × 12 reps", "60 segundos", 1),
      ex("Remo renegado", "3 × 10 reps", "60 segundos", 1),
      ex("Desplantes alternados", "3 × 12 reps", "60 segundos", 3),
      ex("Devil press", "3 × 8 reps", "90 segundos", 1),
      ex("Plancha con toque de hombro", "3 × 20 reps", "45 segundos", 7)
    ],
    [
      ex("Caminata suave", "2 minutos", "—", 5),
      ex("Estiramiento de hombros", "2 × 30 segundos", "Sin descanso", 0),
      ex("Estiramiento de piernas", "2 × 30 segundos", "Sin descanso", 3)
    ]
  ),

  routine(17, "funcional", "Potencia y explosividad", "Avanzado", 35, "Kettlebell",
    "Potencia · Velocidad",
    "Desarrolla producción de fuerza y coordinación mediante movimientos explosivos.",
    1,
    [
      ex("Trote en el lugar", "2 × 30 segundos", "20 segundos", 4),
      ex("Movilidad de cadera", "2 × 30 segundos", "Sin descanso", 3),
      ex("Sentadillas progresivas", "2 × 10 reps", "30 segundos", 3)
    ],
    [
      ex("Kettlebell swing", "4 × 12 reps", "60 segundos", 1),
      ex("Jump squats", "3 × 8 reps", "75 segundos", 3),
      ex("Push press", "3 × 10 reps", "75 segundos", 1),
      ex("Burpees", "3 × 10 reps", "75 segundos", 7),
      ex("Desplantes explosivos alternados", "3 × 8 por pierna", "90 segundos", 3)
    ],
    [
      ex("Caminata", "2 minutos", "—", 5),
      ex("Estiramiento de cuádriceps", "2 × 30 segundos", "Sin descanso", 3),
      ex("Estiramiento de hombros", "2 × 30 segundos", "Sin descanso", 0)
    ]
  ),

  routine(18, "funcional", "EMOM full body", "Intermedio", 30, "Mancuernas",
    "Resistencia · Coordinación",
    "EMOM de 20 minutos con cinco estaciones. Realiza el trabajo al inicio de cada minuto y descansa el tiempo restante.",
    0,
    [
      ex("Movilidad general", "2 minutos", "—", 0),
      ex("Jumping jacks", "2 × 30 segundos", "20 segundos", 4),
      ex("Sentadillas libres", "2 × 12 reps", "30 segundos", 3)
    ],
    [
      ex("Minuto 1 · Devil press", "8 reps", "Resto del minuto", 1),
      ex("Minuto 2 · Goblet squat", "12 reps", "Resto del minuto", 3),
      ex("Minuto 3 · Push ups", "10 reps", "Resto del minuto", 7),
      ex("Minuto 4 · Remo con mancuernas", "12 reps", "Resto del minuto", 2),
      ex("Minuto 5 · Burpees", "8 reps", "Resto del minuto", 7)
    ],
    [
      ex("Caminata suave", "2 minutos", "—", 5),
      ex("Estiramiento de espalda", "2 × 30 segundos", "Sin descanso", 2),
      ex("Respiración profunda", "2 minutos", "—", 0)
    ]
  )

];

// =========================================
// ELEMENTOS HTML
// =========================================

const categoryGrid = document.getElementById("categoryGrid");
const workoutGrid = document.getElementById("workoutGrid");
const searchInput = document.getElementById("searchInput");
const levelFilter = document.getElementById("levelFilter");
const durationFilter = document.getElementById("durationFilter");
const equipmentFilter = document.getElementById("equipmentFilter");

let selectedCategory = "";
let favorites = JSON.parse(localStorage.getItem("forgeFavorites") || "[]");
let currentWorkout = null;
let timerSeconds = 0;
let timerInterval = null;
let timerRunning = false;

// =========================================
// CATEGORÍAS
// =========================================

function renderCategories() {

  categoryGrid.innerHTML = categories.map(category => `

    <article class="category-card"
      data-category="${category.id}"
      tabindex="0" role="button">

      <img src="${category.image}" alt="${category.name}" loading="lazy">

      <span class="category-arrow">↗</span>

      <div class="category-info">
        <span class="category-number">${category.number} / CATEGORY</span>
        <h3>${category.name.toUpperCase()}</h3>
        <p>${category.desc}</p>
      </div>

    </article>

  `).join("");

  categoryGrid.querySelectorAll(".category-card").forEach(card => {

    const select = () => {

      selectedCategory = card.dataset.category;

      document.getElementById("activeCategoryLabel").textContent =
        categoryName(selectedCategory).toUpperCase();

      renderWorkouts();

      document.getElementById("biblioteca").scrollIntoView({
        behavior: "smooth"
      });

    };

    card.addEventListener("click", select);

    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select();
      }
    });

  });

}

// =========================================
// NOMBRES Y FAVORITOS
// =========================================

function categoryName(id) {
  return categories.find(c => c.id === id)?.name || id;
}

function updateFavorites() {
  document.getElementById("favoriteCount").textContent = favorites.length;
}

function saveFavorites() {
  localStorage.setItem("forgeFavorites", JSON.stringify(favorites));
  updateFavorites();
}

// =========================================
// TARJETAS DE ENTRENAMIENTO
// =========================================

function renderWorkouts() {

  const term = searchInput.value.trim().toLowerCase();
  const level = levelFilter.value;
  const duration = Number(durationFilter.value);
  const equipment = equipmentFilter.value;

  const filtered = workouts.filter(w => {

    const text = [
      w.title, w.description, w.focus, w.equipment,
      w.level, ...w.warmup.map(e => e.name),
      ...w.main.map(e => e.name),
      ...w.cooldown.map(e => e.name)
    ].join(" ").toLowerCase();

    return (
      (!selectedCategory || w.category === selectedCategory) &&
      (!term || text.includes(term)) &&
      (!level || w.level === level) &&
      (!duration || w.duration <= duration) &&
      (!equipment || w.equipment.includes(equipment))
    );

  });

  document.getElementById("resultCount").textContent =
    `${filtered.length} ENTRENAMIENTO${filtered.length === 1 ? "" : "S"}`;

  workoutGrid.innerHTML = filtered.map(w => `

    <article class="workout-card" data-id="${w.id}" tabindex="0" role="button">

      <div class="workout-thumb">
        <img src="${w.image}" alt="${w.title}" loading="lazy">
        <span class="level-pill">${w.level.toUpperCase()}</span>
        <span class="duration-pill">${w.duration} MIN</span>
      </div>

      <div class="card-body">

        <span class="card-category">${categoryName(w.category).toUpperCase()}</span>

        <h3>${w.title}</h3>

        <p>${w.description}</p>

        <div class="card-footer">
          <span>${w.equipment.toUpperCase()}</span>
          <span>↗</span>
        </div>

      </div>

    </article>

  `).join("");

  document.getElementById("emptyState").classList.toggle("hidden", filtered.length > 0);
  workoutGrid.classList.toggle("hidden", filtered.length === 0);

  workoutGrid.querySelectorAll(".workout-card").forEach(card => {
    card.addEventListener("click", () => openWorkout(Number(card.dataset.id)));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter") openWorkout(Number(card.dataset.id));
    });
  });

  updateFavorites();

}

// =========================================
// MOSTRAR EJERCICIOS CON IMAGEN
// =========================================

function renderExercise(exercise, index) {

  return `

    <article class="exercise-detail">

      <img
        src="${exercise.image}"
        alt="Imagen ilustrativa de ${exercise.name}"
        loading="lazy"
      >

      <div class="exercise-detail-info">

        <span class="exercise-number">EJERCICIO ${String(index + 1).padStart(2, "0")}</span>

        <h4>${exercise.name}</h4>

        <p>${exercise.prescription}</p>

        <small>DESCANSO: ${exercise.rest}</small>

        <a
          href="https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.name + " técnica ejercicio")}"
          target="_blank"
          rel="noopener noreferrer"
          class="exercise-video"
        >
          VER DEMOSTRACIÓN EN VIDEO ↗
        </a>

      </div>

    </article>

  `;

}

// =========================================
// ABRIR RUTINA COMPLETA
// =========================================

function openWorkout(id) {

  currentWorkout = workouts.find(w => w.id === id);
  if (!currentWorkout) return;

  const w = currentWorkout;

  document.getElementById("modalImage").style.backgroundImage =
    `url("${w.image}")`;

  document.getElementById("modalCategory").textContent =
    categoryName(w.category).toUpperCase();

  document.getElementById("modalMeta").textContent =
    `${w.level.toUpperCase()} · ${w.duration} MIN · ${w.equipment.toUpperCase()}`;

  document.getElementById("modalTitle").textContent = w.title;
  document.getElementById("modalDescription").textContent = w.description;

  document.getElementById("exerciseSummary").textContent =
    `${w.warmup.length + w.main.length + w.cooldown.length} EJERCICIOS`;

  document.getElementById("exerciseList").innerHTML = `

    <div class="training-section">

      <div class="training-section-heading">
        <span>01</span>
        <div>
          <h3>CALENTAMIENTO</h3>
          <p>Prepara tu cuerpo antes de comenzar.</p>
        </div>
        <b>8-10 MIN</b>
      </div>

      ${w.warmup.map(renderExercise).join("")}

    </div>

    <div class="training-section main-training">

      <div class="training-section-heading">
        <span>02</span>
        <div>
          <h3>RUTINA PRINCIPAL</h3>
          <p>Realiza los ejercicios respetando series, repeticiones y descansos.</p>
        </div>
        <b>${w.duration - 15} MIN APROX.</b>
      </div>

      ${w.main.map(renderExercise).join("")}

    </div>

    <div class="training-section">

      <div class="training-section-heading">
        <span>03</span>
        <div>
          <h3>ESTIRAMIENTO</h3>
          <p>Regresa progresivamente a un estado de calma.</p>
        </div>
        <b>5-8 MIN</b>
      </div>

      ${w.cooldown.map(renderExercise).join("")}

    </div>

    <div class="training-tips">
      <h3>RECOMENDACIONES</h3>
      <p>• Realiza los movimientos con técnica controlada.</p>
      <p>• Selecciona un peso que puedas manejar correctamente.</p>
      <p>• Respeta los descansos y adapta el volumen a tu condición.</p>
      <p>• Detén el entrenamiento si sientes dolor.</p>
    </div>

  `;

  document.getElementById("modalFavorite").textContent =
    favorites.includes(id) ? "★ GUARDADO" : "☆ GUARDAR";

  document.getElementById("workoutModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";

}

// =========================================
// CERRAR RUTINA
// =========================================

function closeWorkout() {
  document.getElementById("workoutModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// =========================================
// FAVORITOS
// =========================================

document.getElementById("modalFavorite").addEventListener("click", () => {

  if (!currentWorkout) return;

  const id = currentWorkout.id;

  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }

  saveFavorites();

  document.getElementById("modalFavorite").textContent =
    favorites.includes(id) ? "★ GUARDADO" : "☆ GUARDAR";

});

document.getElementById("showFavorites").addEventListener("click", () => {

  selectedCategory = "";

  searchInput.value = "";
  levelFilter.value = "";
  durationFilter.value = "";
  equipmentFilter.value = "";

  const ids = new Set(favorites);
  const saved = workouts.filter(w => ids.has(w.id));

  document.getElementById("activeCategoryLabel").textContent = "MIS FAVORITOS";

  document.getElementById("resultCount").textContent =
    `${saved.length} FAVORITOS`;

  workoutGrid.innerHTML = saved.map(w => `

    <article class="workout-card" data-id="${w.id}">
      <div class="workout-thumb">
        <img src="${w.image}" alt="${w.title}">
        <span class="level-pill">${w.level.toUpperCase()}</span>
        <span class="duration-pill">${w.duration} MIN</span>
      </div>
      <div class="card-body">
        <span class="card-category">${categoryName(w.category).toUpperCase()}</span>
        <h3>${w.title}</h3>
        <p>${w.description}</p>
        <div class="card-footer">
          <span>${w.equipment.toUpperCase()}</span>
          <span>↗</span>
        </div>
      </div>
    </article>

  `).join("");

  document.getElementById("emptyState").classList.toggle("hidden", saved.length > 0);
  workoutGrid.classList.toggle("hidden", saved.length === 0);

  workoutGrid.querySelectorAll(".workout-card").forEach(card => {
    card.addEventListener("click", () => openWorkout(Number(card.dataset.id)));
  });

  document.getElementById("biblioteca").scrollIntoView({ behavior: "smooth" });

});

// =========================================
// BUSCADOR Y FILTROS
// =========================================

[searchInput, levelFilter, durationFilter, equipmentFilter].forEach(element => {

  element.addEventListener(
    element === searchInput ? "input" : "change",
    renderWorkouts
  );

});

document.getElementById("clearFilters").addEventListener("click", () => {

  searchInput.value = "";
  levelFilter.value = "";
  durationFilter.value = "";
  equipmentFilter.value = "";
  selectedCategory = "";

  document.getElementById("activeCategoryLabel").textContent = "MOSTRANDO TODO";

  renderWorkouts();

});

document.getElementById("resetEmpty").addEventListener("click", () => {
  document.getElementById("clearFilters").click();
});

// =========================================
// CRONÓMETRO
// =========================================

function updateTimer() {

  const min = Math.floor(timerSeconds / 60);
  const sec = timerSeconds % 60;

  document.getElementById("timerDisplay").textContent =
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

}

function stopTimer() {

  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  document.getElementById("timerStart").textContent = "INICIAR";

}

function openPlayer() {

  if (!currentWorkout) return;

  closeWorkout();

  stopTimer();
  timerSeconds = 0;
  updateTimer();

  document.getElementById("playerTitle").textContent = currentWorkout.title;
  document.getElementById("playerModal").classList.remove("hidden");

  document.body.style.overflow = "hidden";

}

function closePlayer() {

  stopTimer();

  document.getElementById("playerModal").classList.add("hidden");
  document.body.style.overflow = "";

}

document.getElementById("startWorkout").addEventListener("click", openPlayer);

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

// =========================================
// CERRAR VENTANAS
// =========================================

document.getElementById("closeModal").addEventListener("click", closeWorkout);
document.getElementById("closePlayer").addEventListener("click", closePlayer);

document.getElementById("workoutModal").addEventListener("click", e => {
  if (e.target.id === "workoutModal") closeWorkout();
});

document.getElementById("playerModal").addEventListener("click", e => {
  if (e.target.id === "playerModal") closePlayer();
});

document.addEventListener("keydown", e => {

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchInput.focus();
  }

  if (e.key === "Escape") {
    closeWorkout();
    closePlayer();
  }

});

// =========================================
// INICIAR FORGE
// =========================================

renderCategories();
renderWorkouts();
updateFavorites();

console.log("FORGE 2.0 iniciado correctamente.");
console.log("Entrenamientos disponibles:", workouts.length);

