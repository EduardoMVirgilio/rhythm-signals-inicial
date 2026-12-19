export const CELLS = [
  {
    id: 1,
    name: "NEGRA (Tierra)",
    pattern: [1, 0, 0, 0],
    phon: "1 - - -",
    use: "Pulso base de marcha, bombo en 4 o acento de campana cha-cha-chá. Ideal para anclar el tiempo.",
  },
  {
    id: 2,
    name: "CONTRATIEMPO (Aire)",
    pattern: [0, 0, 1, 0],
    phon: "- - y -",
    use: "Esencial para el guajeo de piano, guitarra rítmica en reggae/ska latino y respuesta de cencerro.",
  },
  {
    id: 3,
    name: "CORCHEAS (Tierra y Aire)",
    pattern: [1, 0, 1, 0],
    phon: "1 - y -",
    use: "Base constante de hi-hat, maracas o cáscara en tiempo moderado. Mantiene el flujo binario parejo.",
  },
  {
    id: 4,
    name: "CUARTINA (4 Semis)",
    pattern: [1, 1, 1, 1],
    phon: "1 e y a",
    use: "Redoble corto de timbal, corte de cierre de sección o acentuación llena de toda la banda.",
  },
  {
    id: 5,
    name: "GALOPA (Tierra + 2 últimas)",
    pattern: [1, 0, 1, 1],
    phon: "1 - y a",
    use: "Muy común en el patrón de cáscara, repiques de conga y frases de metales en salsa y mambo.",
  },
  {
    id: 6,
    name: "GALOPA INVERTIDA",
    pattern: [1, 1, 1, 0],
    phon: "1 e y -",
    use: "Corte clásico de entrada a un estribillo o acento de tambor chico en candombe y samba-reggae.",
  },
  {
    id: 7,
    name: 'SÍNCOPA CORTA (El "Salto")',
    pattern: [1, 1, 0, 1],
    phon: "1 e - a",
    use: "Típica del fraseo de tumbadoras (palma-punta-abierto) y cortes sincopados de bajo en timba.",
  },
  {
    id: 8,
    name: "ANTICIPACIÓN (4ª Semi)",
    pattern: [0, 0, 0, 1],
    phon: "- - - a",
    use: "La célula más importante del tumbao afrolatino: anticipa el tiempo siguiente antes de caer a tierra.",
  },
  {
    id: 9,
    name: "DOS ÚLTIMAS SEMICORCHEAS",
    pattern: [0, 0, 1, 1],
    phon: "- - y a",
    use: "Impulso de contratiempo hacia la tierra siguiente. Muy usado en cortes de batería y bongo.",
  },
  {
    id: 10,
    name: "SÍNCOPA CENTRAL",
    pattern: [0, 1, 1, 0],
    phon: "- e y -",
    use: "Desplaza el peso fuera de la tierra. Excelente para juegos de respuesta entre maderas y parches.",
  },
  {
    id: 11,
    name: "DOBLE SÍNCOPA (Tresillo)",
    pattern: [1, 0, 0, 1],
    phon: "1 - - a",
    use: "Equivale a corchea con puntillo + semicorchea. Base del patrón de bombo de son, cumbia y reggaetón.",
  },
  {
    id: 12,
    name: "CONTRATIEMPO DOBLE",
    pattern: [0, 1, 0, 1],
    phon: "- e - a",
    use: "Todas las semicorcheas débiles. Desafío de precisión rítmica que genera sensación de flotación.",
  },
];

// 2. DATOS: RUTINAS DE 4 TIEMPOS (1 MANO Y 2 MANOS)
export const ROUTINES = [
  {
    id: "r1",
    title: "EJERCICIO 1: Clave de Son (3-2) adaptada",
    level: "Inicial",
    style: "Son / Salsa",
    hands: 1,
    beats1: [
      [1, 0, 0, 1],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [1, 0, 0, 0],
    ],
  },
  {
    id: "r2",
    title: "EJERCICIO 2: Tumbao de Bajo y Conga",
    level: "Inicial",
    style: "Guaguancó / Bolero-Son",
    hands: 1,
    beats1: [
      [1, 0, 0, 0],
      [1, 0, 0, 0],
      [0, 0, 1, 1],
      [0, 0, 0, 0],
    ],
  },
  {
    id: "r3",
    title: "EJERCICIO 3: Fraseo de Cáscara y Corte",
    level: "Intermedio",
    style: "Timba / Mambo",
    hands: 1,
    beats1: [
      [1, 0, 1, 1],
      [0, 0, 1, 0],
      [1, 0, 0, 1],
      [0, 0, 1, 0],
    ],
  },
  {
    id: "r4",
    title: "EJERCICIO 4: Corte Obligado de Cierre (Tutti)",
    level: "Intermedio",
    style: "Cierre / Break",
    hands: 1,
    beats1: [
      [1, 1, 1, 1],
      [1, 0, 1, 0],
      [0, 0, 0, 1],
      [1, 0, 0, 0],
    ],
  },
  {
    id: "r5",
    title: "EJERCICIO 5: Independencia a 2 Manos (Clave + Pulso)",
    level: "Intermedio",
    style: "Ensamble / Polirritmia",
    hands: 2,
    beats1: [
      [1, 0, 0, 1],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [1, 0, 0, 0],
    ], // Derecha: Clave
    beats2: [
      [1, 0, 0, 0],
      [1, 0, 0, 0],
      [1, 0, 0, 0],
      [1, 0, 0, 0],
    ], // Izquierda: Negra
  },
  {
    id: "r6",
    title: "EJERCICIO 6: Diálogo 2 Manos (Galopa vs Contratiempo)",
    level: "Avanzado",
    style: "Candombe / Timba",
    hands: 2,
    beats1: [
      [1, 0, 1, 1],
      [1, 1, 1, 0],
      [1, 0, 0, 1],
      [1, 1, 1, 1],
    ], // Derecha: Fraseo
    beats2: [
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
    ], // Izquierda: Contratiempo
  },
];

export const SUB = ["1", "e", "y", "a"];
export const FINGER = ["Índice", "Mayor", "Anular", "Meñique"];
export const ACCENT = "#e11d48";
export const INK = "#14171f";
