export const CATEGORIES = [
  {
    id: "cat-1",
    number: 1,
    title: "DIRECCIÓN Y CONTROL",
    description:
      "Organizar al grupo, elegir quién participa y marcar las entradas y los cortes.",
    signs: [
      {
        num: "01",
        name: "Entrada",
        how: "Llevá la mano hacia los músicos con un movimiento decidido, como si lanzaras algo.",
        meaning: "Empiezan a hacer lo que se indicó antes.",
        cue: "Mano hacia adelante ↗",
      },
      {
        num: "03",
        name: "Dejar de tocar",
        how: "Con la palma hacia arriba, dibujá un círculo pequeño. Después hacé un corte horizontal y cerrá el puño.",
        meaning: "Los músicos indicados paran de tocar en ese momento.",
        cue: "Círculo + corte horizontal ✂",
      },
      {
        num: "04",
        name: "Seleccionar",
        how: "Señalá con el índice a cada músico que querés elegir.",
        meaning: "La próxima indicación es solo para las personas señaladas.",
        cue: "Índice señalando ☞",
      },
      {
        num: "05",
        name: "Dividir en grupos",
        how: "Marcá los extremos del grupo y acercá las manos hacia el centro.",
        meaning:
          "Se forman equipos que pueden recibir indicaciones por separado.",
        cue: "Manos hacia el centro ⤏⤎",
      },
      {
        num: "06",
        name: "Todo el grupo",
        how: "Con el índice extendido, dibujá un semicírculo amplio por encima de tu cabeza.",
        meaning: "La indicación es para todos los músicos.",
        cue: "Arco sobre la cabeza ⌒",
      },
      {
        num: "25",
        name: "Esperar",
        how: "Levantá una mano abierta con la palma mirando al grupo.",
        meaning:
          "Los músicos esperan. Las próximas señas se muestran, pero todavía no se tocan.",
        cue: "Palma abierta al frente ✋",
      },
      {
        num: "35",
        name: "Aviso de final",
        how: "Pasá una mano plana de lado a lado frente al cuello.",
        meaning:
          "Avisás que la música está por terminar. La próxima seña o corte marca el final.",
        cue: "Corte frente al cuello ↔",
      },
      {
        num: "50",
        name: "Mirar al director",
        how: "Señalá tu ojo con el índice.",
        meaning:
          "Todos miran al director y prestan atención a la próxima indicación.",
        cue: "Índice al ojo 👁",
      },
    ],
  },
  {
    id: "cat-2",
    number: 2,
    title: "VOLUMEN Y SONIDO",
    description: "Cambiar la fuerza, la duración y la forma de los sonidos.",
    signs: [
      {
        num: "07",
        name: "Subir / bajar volumen",
        how: "Palmas hacia arriba: subí las manos. Palmas hacia abajo: bajalas.",
        meaning: "Los músicos tocan más fuerte o más suave.",
        cue: "Palmas arriba / abajo ↕",
      },
      {
        num: "08",
        name: "Fuerte / muy fuerte",
        how: "Apoyá un puño en el pecho para fuerte. Apoyá los dos para muy fuerte.",
        meaning: "La próxima entrada se toca fuerte o muy fuerte.",
        cue: "1 o 2 puños al pecho ✊",
      },
      {
        num: "09",
        name: "Suave / poquito",
        how: "Juntá las puntas del pulgar y el índice, como si sostuvieras algo pequeño.",
        meaning:
          "Se toca suave. Junto a otra seña, indica hacer esa acción en menor cantidad.",
        cue: "Pinza pequeña 🤏",
      },
      {
        num: "10",
        name: "Golpe corto",
        how: "Juntá el pulgar y el índice formando una O. Mantené esa forma al dar la entrada.",
        meaning: "Se hace un golpe breve y después silencio.",
        cue: "Pulgar e índice en O 👌",
      },
      {
        num: "11",
        name: "Sonido largo / redoble",
        how: "Dejá una mano plana con la palma hacia arriba. Para terminar, girala hacia abajo.",
        meaning: "Se mantiene un sonido largo o un redoble hasta el corte.",
        cue: "Palma plana extendida ⎯",
      },
      {
        num: "23",
        name: "Silenciar",
        how: "Abrí y cerrá los dedos contra el pulgar, como una boca que se abre y se cierra.",
        meaning:
          "Se dejan de hacer sonidos mientras dure la seña, pero se sigue contando el ritmo por dentro.",
        cue: "Pinza que abre/cierra 🔇",
      },
      {
        num: "32",
        name: "Recorrer el grupo",
        how: "Con el brazo extendido y el índice hacia abajo, recorré el grupo de un lado al otro con la mano.",
        meaning:
          "Cada músico sube el volumen cuando el gesto pasa por delante y luego vuelve al nivel anterior.",
        cue: "Barrido lateral ⇄",
      },
      {
        num: "43",
        name: "Bajar hasta desaparecer",
        how: "Llevá la mano hacia un costado y girá la muñeca hacia el lado contrario.",
        meaning:
          "Los músicos elegidos bajan el volumen poco a poco hasta dejar de sonar.",
        cue: "Giro suave al costado ↘",
      },
      {
        num: "46",
        name: "Golpear la madera",
        how: "Con los dos índices, simulá golpear los costados de un instrumento.",
        meaning:
          "Los percusionistas golpean solo los costados o la parte de madera de sus instrumentos.",
        cue: "Dos índices alternados 🪵",
      },
    ],
  },
  {
    id: "cat-3",
    number: 3,
    title: "RITMO Y ESTRUCTURA",
    description:
      "Ordenar los pulsos, las repeticiones, las cuentas y la velocidad.",
    signs: [
      {
        num: "13",
        name: "Base",
        how: "Con la palma hacia abajo, hacé círculos como si alisaras una mesa.",
        meaning: "El músico mantiene un ritmo estable que acompaña al grupo.",
        cue: "Círculo plano abajo ↻",
      },
      {
        num: "17",
        name: "Repetir",
        how: "Formá una U acostada con el pulgar y los demás dedos juntos.",
        meaning:
          "Se repite una y otra vez el ritmo o la frase que está sonando.",
        cue: "Mano en U horizontal 🔁",
      },
      {
        num: "18",
        name: "Ritmo guía",
        how: "Girás el pulgar y el índice como si usaras una llave.",
        meaning: "Se establece un ritmo corto que sirve de guía para el resto.",
        cue: "Giro de llave 🔑",
      },
      {
        num: "19",
        name: "Golpes principales",
        how: "Apoyá un puño sobre la palma abierta de la otra mano.",
        meaning: "Se destacan los golpes principales del ritmo.",
        cue: "Puño sobre palma ↓",
      },
      {
        num: "20",
        name: "Golpes entre pulsos",
        how: "Mantené un puño flotando por encima de la palma abierta de la otra mano.",
        meaning: "Se destacan los golpes que van entre los golpes principales.",
        cue: "Puño flotando arriba ⇕",
      },
      {
        num: "24",
        name: "Acelerar / ir más lento",
        how: "Hacé un movimiento circular continuo con la mano hacia adelante o hacia atrás.",
        meaning: "El grupo aumenta o baja la velocidad poco a poco.",
        cue: "Rueda hacia adelante/atrás ⟳",
      },
      {
        num: "26",
        name: "Seguir igual",
        how: "Con la mano abierta hacia abajo, girá la muñeca hasta apuntar hacia adelante.",
        meaning: "Se mantiene lo que ya se está tocando, sin cambios.",
        cue: "Mano hacia adelante →",
      },
      {
        num: "28",
        name: "Cantidad de pulsos",
        how: "Formá una C con una mano y mostrá un número con la otra.",
        meaning: "Indica cuántos pulsos tiene cada vuelta del ritmo.",
        cue: "Letra C + número 🔢",
      },
      {
        num: "29",
        name: "Dividir cada pulso",
        how: "Mostrá un número con los dedos de una mano y cubrilos con la otra formando un arco.",
        meaning: "Indica en cuántas partes se divide cada pulso.",
        cue: "Número bajo arco ⌒",
      },
      {
        num: "30",
        name: "Marcar la cuenta",
        how: "Marcá el ritmo con movimientos claros, haciendo que el primer golpe salga desde afuera del cuerpo.",
        meaning:
          "Los músicos siguen esa cuenta para saber dónde empieza cada vuelta.",
        cue: "Dirección de compás ♩",
      },
      {
        num: "31",
        name: "Leer los dedos",
        how: "Mostrá algunos dedos extendidos y otros doblados. Después marcá la entrada.",
        meaning:
          "Los dedos extendidos indican sonidos; los doblados, silencio.",
        cue: "Dedos arriba / abajo ✌",
      },
      {
        num: "33",
        name: "Volver al primer golpe",
        how: "Juntá las manos formando una T y marcá la entrada.",
        meaning:
          "Los músicos elegidos reinician su ritmo desde el primer golpe.",
        cue: "Manos en T ⊤",
      },
      {
        num: "34",
        name: "Más / menos sonidos",
        how: "Mové una o las dos manos alternadamente, con las palmas hacia abajo, como alas.",
        meaning:
          "Cuanto más rápido movés las manos, más sonidos hacen. Cuanto más lento, menos sonidos.",
        cue: "Aleteo con palmas ⇅",
      },
      {
        num: "51",
        name: "Mantener el pulso",
        how: "Golpeá los índices de ambas manos entre sí, como si fueran baquetas.",
        meaning:
          "El músico elegido mantiene un pulso parejo para que el grupo pueda seguirlo.",
        cue: "Índices chocando 🥁",
      },
    ],
  },
  {
    id: "cat-4",
    number: 4,
    title: "CREACIÓN E INTERACCIÓN",
    description: "Inventar ideas, hacer solos, acompañar y responder.",
    signs: [
      {
        num: "02",
        name: "Aporte libre",
        how: "Poné la palma hacia arriba y acercá los dedos hacia vos.",
        meaning: "El músico inventa un ritmo o una idea propia.",
        cue: "Palma arriba llamando ↶",
      },
      {
        num: "12",
        name: "Figura / solo",
        how: "Dibujá en el aire una línea ondulada con una o las dos manos.",
        meaning:
          "El músico elegido toca una idea propia y se destaca del resto.",
        cue: "Línea ondulada 〰",
      },
      {
        num: "14",
        name: "Acompañar una idea",
        how: "Señalá al músico que tiene la idea y después al que va a acompañarlo. Juntá las puntas de los índices.",
        meaning:
          "El segundo músico acompaña o refuerza lo que toca el primero.",
        cue: "Unir puntas de índices →←",
      },
      {
        num: "15",
        name: "Tocar igual",
        how: "Señalá a quien va a copiar, juntá las palmas y apuntá al músico que será imitado.",
        meaning:
          "El músico señalado toca el mismo ritmo o melodía que el otro.",
        cue: "Palmas juntas 🙌",
      },
      {
        num: "16",
        name: "Tocar en los espacios",
        how: "Desde el gesto de tocar igual, abrí y cerrá las manos lentamente mientras las subís.",
        meaning:
          "El músico agrega sonidos en los espacios que deja el otro, sin tocar al mismo tiempo.",
        cue: "Manos abriendo/subiendo ⇅",
      },
      {
        num: "36",
        name: "Corte y seguir",
        how: "Señalá a un músico, dibujá un corte diagonal hacia abajo y después indicá seguir.",
        meaning:
          "El músico elegido hace un corte o solo breve mientras los demás paran. Después vuelven juntos.",
        cue: "Corte diagonal + seguir ↘",
      },
      {
        num: "37",
        name: "Corte y respuesta",
        how: "Indicá un corte al músico que propone y otro al grupo que responde. Después indicá seguir.",
        meaning:
          "Un músico hace un corte y el grupo elegido lo repite una vez. Luego retoman el ritmo.",
        cue: "Doble corte ⇄",
      },
      {
        num: "38",
        name: "Pregunta y respuesta",
        how: "Señalá al solista y alterná los gestos de corte entre él y el grupo.",
        meaning:
          "El solista y el grupo se responden por turnos hasta recibir otra indicación.",
        cue: "Turnos alternados ⇆",
      },
    ],
  },
  {
    id: "cat-5",
    number: 5,
    title: "CAMBIOS Y RECURSOS",
    description:
      "Transformar o recuperar ideas y cambiar la forma de producir sonidos.",
    signs: [
      {
        num: "21",
        name: "Desarrollar una idea",
        how: "Poné las palmas enfrentadas y separalas lentamente hacia los costados.",
        meaning:
          "La idea cambia poco a poco: se agregan, quitan o mueven sonidos.",
        cue: "Separar palmas ←|→",
      },
      {
        num: "22",
        name: "Volver al comienzo",
        how: "Separá las manos con las palmas enfrentadas y acercalas hasta dejarlas casi juntas.",
        meaning:
          "Se dejan los cambios y se vuelve al ritmo o idea del comienzo.",
        cue: "Acercar palmas →|←",
      },
      {
        num: "27",
        name: "Guardar / recuperar",
        how: "Tocate la frente con un índice y mostrá un número con la otra mano.",
        meaning:
          "La primera vez se guarda lo que suena con ese número. Después, el número permite recuperarlo.",
        cue: "Índice en frente + nº 🧠",
      },
      {
        num: "39",
        name: "Lo de antes",
        how: "Señalá hacia atrás con el pulgar, por encima del hombro.",
        meaning: "Se refiere al ritmo o idea que se tocaba antes.",
        cue: "Pulgar atrás ↶",
      },
      {
        num: "40",
        name: "Lo que viene",
        how: "Hacé pequeños círculos hacia adelante con el índice.",
        meaning: "Se refiere a lo que va a pasar en el siguiente paso.",
        cue: "Círculos adelante ↷",
      },
      {
        num: "41",
        name: "Lo que suena ahora",
        how: "Apuntá con el índice hacia el suelo.",
        meaning: "Se refiere a la música que está sonando en ese momento.",
        cue: "Índice al suelo ↓",
      },
      {
        num: "42",
        name: "Cambiar de idea",
        how: "Hacé con la mano el gesto de dar vuelta una página, de derecha a izquierda.",
        meaning:
          "Se empieza una idea nueva y diferente, manteniendo la misma velocidad.",
        cue: "Dar vuelta página ↩",
      },
      {
        num: "44",
        name: "Cambiar algo",
        how: "Extendé los brazos a los costados con los puños cerrados y dejalos caer para dar la entrada.",
        meaning:
          "Se modifica una parte del ritmo, pero se mantiene la idea general.",
        cue: "Puños caen ↓↓",
      },
      {
        num: "45",
        name: "Tocar un tema preparado",
        how: "Apoyá un puño sobre la cabeza y mostrá un número con la otra mano.",
        meaning:
          "Se toca la parte o canción ensayada que corresponde a ese número.",
        cue: "Puño en cabeza + nº 🎵",
      },
      {
        num: "47",
        name: "Usar la voz",
        how: "Señalá tu boca con el índice.",
        meaning:
          "Los músicos usan la voz para cantar o hacer ritmos, en lugar del instrumento.",
        cue: "Índice a la boca 🗣",
      },
      {
        num: "48",
        name: "Hacer palmas",
        how: "Mostrá las dos palmas enfrentadas, como para aplaudir.",
        meaning:
          "Los músicos dejan un momento el instrumento y acompañan con palmas.",
        cue: "Palmas enfrentadas 👏",
      },
      {
        num: "49",
        name: "Volver al instrumento",
        how: "Imitá con las manos el movimiento de tocar el instrumento.",
        meaning:
          "Los músicos dejan la voz o las palmas y vuelven a tocar su instrumento.",
        cue: "Gesto de tocar 🎶",
      },
    ],
  },
];