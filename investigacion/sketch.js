
// https://youtu.be/jXxZgEizZ98 (video gabriela)
// https://youtu.be/n2g6YbwI8cc (video matias)

let pantallaActual = 0;
let fondos = [];
let textos = [];
let boton1Texto = [];
let boton1Destino = [];
let boton2Texto = [];
let boton2Destino = [];

let musicaFondo;
let sonidoDerrota;
let sonidoVictoria;

function preload() {

  // Cargamos los fondos del 0 al 13
  for (let i = 0; i <= 13; i++) {
    fondos[i] = loadImage('pantalla' + i + '.jpg');
  }

  musicaFondo = loadSound('musicaTension.wav');
  sonidoDerrota = loadSound('derrota.wav');
  sonidoVictoria = loadSound('victoria.wav');
}

function setup() {
  createCanvas(800, 450);

  // Textos narrativos de cada pantalla
  textos = [

    "Expediente 064\n\nMenú Principal",

    "El jefe José te llama a su oficina. -Pepe, tu desempeño ha sido excelente en estos meses. Tengo un caso de desapariciones para ti. Si lo resuelves rápido, el ascenso es tuyo y podrás pagar todas tus deudas.",

    "Te asignan a Jorge. Notas que hay demasiadas desapariciones y crees que están conectadas. Jorge te responde de mala manera y le resta importancia al asunto.",

    "Llega el reporte de un robo extraño en una farmacia. Debes decidir a qué darle prioridad en tu investigación el día de hoy.",

    "Decides ignorar la farmacia. Pasan los días revisando expedientes viejos de las desapariciones, pero no encuentras ningún hilo conductor. El caso se enfría.",

    "El jefe José está furioso. Al no resolver el caso y dejar que las desapariciones continúen, te culpa por la ineficiencia. Eres despedido de la fuerza policial.",

    "En la farmacia, descubres que robaron cajas de fuertes somníferos. El dueño se pone agresivo al preguntarle. Vuelves con la información a la comisaría.",

    "Le cuentas a Jorge sobre los somníferos. Se pone muy nervioso, dice que esto es una pérdida de tiempo y abandona repentinamente el caso.",

    "Cruzas la pista de los somníferos a solas. Descubres un patrón: todos los desaparecidos tienen la misma edad, altura y color de pelo.",

    "Sigues a tu ex compañero Jorge por la noche. Conduce durante horas hasta llegar a una zona rural muy alejada de la ciudad.",

    "Siguiendo el rastro de la furgoneta del ladrón de la farmacia, llegas a un campo oscuro en las afueras de la ciudad.",

    "Encuentras un viejo búnker oculto. Escuchas voces adentro. Es la guarida de los secuestradores. Debes tomar una decisión rápida.",

    "Entras solo. Jorge está adentro esperándote. Te golpea por la espalda. Todo se vuelve oscuro. Te conviertes en una víctima más y nunca nadie vuelve a verte.",

    "Irrumpes con el jefe José y un escuadrón. Rescatan a las víctimas y arrestan a Jorge. Eres el héroe de la ciudad. El ascenso es tuyo y tus deudas están pagadas.",

    "Desarrollado por: Matias Grandal y Gabriela Escalante"

  ];

  // Textos del Boton 1
  boton1Texto = [

    "Jugar",
    "Aceptar el caso y conocer a tu compañero",
    "Ignorar su mala actitud y seguir",
    "Investigar el robo de la farmacia",
    "Explicarle al jefe la falta de avances",
    "Volver al Inicio",
    "Comentárselo a Jorge",
    "Investigar a Jorge en secreto",
    "Rastrear las compras de somníferos",
    "Acercarse al lugar",
    "Acercarse al lugar",
    "Entrar solo para atraparlos por sorpresa",
    "Volver al Inicio",
    "Volver al Inicio",
    "Volver al Menú Principal"

  ];

  boton1Destino = [
    1, 2, 3, 6, 5, 0, 7, 9, 10, 11, 11, 12, 0, 0, 0
  ];

  // Textos del Boton 2
  boton2Texto = [

    "Créditos",
    "",
    "",
    "Quedarse en la comisaría viendo expedientes",
    "",
    "",
    "Guardar el dato en secreto",
    "Ignorar su comportamiento y revisar archivos",
    "",
    "",
    "",
    "Retirarse y pedir refuerzos al jefe",
    "",
    "",
    ""

  ];

  boton2Destino = [
    14, 0, 0, 4, 0, 0, 8, 5, 0, 0, 0, 13, 0, 0, 0
  ];
}

function draw() {

  background(20);

  // Dibujar imagen de fondo
  if (pantallaActual >= 0 && pantallaActual <= 13 && fondos[pantallaActual]) {
    image(fondos[pantallaActual], 0, 0, width, height);
  }

  // Pantalla de creditos
  if (pantallaActual === 14) {

    background(20, 15, 35);
    fill(sin(frameCount * 0.05) * 55 + 200, 210, 255);

  } else {

    fill(255);

  }

  // Textos narrativos
  textSize(18);
  textAlign(CENTER, TOP);
  text(textos[pantallaActual], 100, 80, 600, 200);

  // Dibujar Boton 1
  if (boton1Texto[pantallaActual] !== "") {

    dibujarBoton(
      100, 300, 600, 45,
      boton1Texto[pantallaActual]
    );

  }

  // Dibujar Boton 2
  if (boton2Texto[pantallaActual] !== "") {

    dibujarBoton(
      100, 360, 600, 45,
      boton2Texto[pantallaActual]
    );

  }
}

function dibujarBoton(x, y, w, h, textoBoton) {

  let sobreBoton = mouseX > x &&
                   mouseX < x + w &&
                   mouseY > y &&
                   mouseY < y + h;

  if (sobreBoton) {

    fill(80, 150, 200);

  } else {

    fill(50);

  }

  rect(x, y, w, h, 8);

  fill(255);
  textSize(16);
  textAlign(CENTER, CENTER);
  text(textoBoton, x + w / 2, y + h / 2);
}

function mousePressed() {

  userStartAudio();

  // Verificar clics en el Boton 1
  if (boton1Texto[pantallaActual] !== "") {

    if (mouseX > 100 && mouseX < 700 &&
        mouseY > 300 && mouseY < 345) {

      let destino = boton1Destino[pantallaActual];

      manejarSonidosFinales(destino);

      pantallaActual = destino;

    }
  }

  // Verificar clics en el Boton 2
  if (boton2Texto[pantallaActual] !== "") {

    if (mouseX > 100 && mouseX < 700 &&
        mouseY > 360 && mouseY < 405) {

      let destino = boton2Destino[pantallaActual];

      manejarSonidosFinales(destino);

      pantallaActual = destino;

    }
  }
}

function manejarSonidosFinales(destino) {

  // Comenzar la musica al iniciar la aventura
  if (destino === 1) {

    sonidoDerrota.stop();
    sonidoVictoria.stop();

    if (!musicaFondo.isPlaying()) {

      musicaFondo.setVolume(0.5);
      musicaFondo.loop();

    }

  } else if (destino === 5 || destino === 12) {

    // Finales malos
    musicaFondo.stop();
    sonidoDerrota.play();

  } else if (destino === 13) {

    // Final bueno
    musicaFondo.stop();
    sonidoVictoria.play();

  } else if (destino === 0 || destino === 14) {

    // Detener los sonidos al regresar al menu o a creditos
    musicaFondo.stop();
    sonidoDerrota.stop();
    sonidoVictoria.stop();

  }
}
