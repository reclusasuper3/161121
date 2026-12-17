// D + T — todo el contenido queda preparado antes del viaje.
// Fecha de salida: 13 enero 2027. Reencuentro estimado: 13 septiembre 2027.
const FECHA_SALIDA = "2027-01-13";
const FECHA_REGRESO = "2027-05-01";
const FECHA_NOTIFICACION = "2027-02-10";
const FECHA_INICIO_RELACION = "2021-11-16";
const MS_DIA = 24 * 60 * 60 * 1000;

let rotation = 0; // Global variable to track the current rotation of the wheel

function fechaLocal(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0);
}
function hoyLocal() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function diasDesdeSalida() {
  return Math.floor((hoyLocal() - fechaLocal(FECHA_SALIDA)) / MS_DIA);
}
function formatoFecha(date) {
  return date.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function diasRelacion() {
  const ahora = new Date();
  const hoyUTC = Date.UTC(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  const [y, m, d] = FECHA_INICIO_RELACION.split("-").map(Number);
  const inicioUTC = Date.UTC(y, m - 1, d);
  // Sumar uno hace que el día en que empezamos también sea el día 1.
  return Math.max(1, Math.floor((hoyUTC - inicioUTC) / MS_DIA) + 1);
}

function actualizarDiasRelacion() {
  const contador = document.getElementById("relationshipDays");
  if (contador) contador.textContent = String(diasRelacion()).toLocaleString("es-ES");
}
actualizarDiasRelacion();
setInterval(actualizarDiasRelacion, 60 * 1000);

function mostrarNotificacionDeFecha() {
  const notification = document.getElementById("februaryNotification");
  if (!notification) return;

  const today = hoyLocal();
  notification.hidden = today.getTime() !== fechaLocal(FECHA_NOTIFICACION).getTime();
}

mostrarNotificacionDeFecha();

document.getElementById("februaryNotification").addEventListener("click", () => {
  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modalContent");

  modalContent.innerHTML = `
    <p class="eyebrow">10 DE FEBRERO · SOLO PARA TI ♡</p>
    <h3>Muchas felicidades al amor de mi vida.</h3>
    <p>Bueno mi amor, hoy es tu día, y a pesar de la distancia, quiero darte un regalito muyyyyy especial.</p>
    <p>Pero no te lo pondré tan fácil... Para encontrar tu regalo debes ir a mi casa y entrar a mi habitación.</p>
    <b><p>Cuando llegues, piensa en Pablo Alborán y la primera pista encontrarás!!!</p></b>
    <p>Suerteeee</p>
    <p><em>P.D.: No pierdas la pista, que sólo puedes verla hoy!</em></p>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

// 80 mensajes preparados de antemano. El botón elige uno al azar y evita repetir
// el último que ha aparecido en este mismo navegador.
const mensajes = [
  "Te echo de menos, mi cuchicú. Pero cada día que pasa es un día menos para volver a abrazarte.",
  "Ojalá pudiera aparecer ahora mismo, darte un beso y quedarme un ratito más.",
  "Aunque hoy estemos lejos, sigues siendo mi persona favorita. Hoy y siempre.",
  "Un recordatorio por si se te olvida: te quiero con el alma.",
  "Estoy muy orgullosa de ti.",
  "Podemos con esto y más.",
  "Si pudiera teletransportarme, ahora mismo estaría robándote un abrazo.",
  "Me debes unos churros para cuando vuelva muajajaj",
  "Te mando un beso casi tan grande como ESPAÑÑÑÑÑA.",
  "Nos quedan tantas cosas por hacer que ocho meses no nos dan ni para empezar.",
  "Mi plan favorito sigue siendo cualquiera en el que estés tú.",
  "¿Miramos un capítulo de Aquí no hay quien viva juntos esta noche? :)",
  "Mi Daniiiiins el más bonitoooooo.",
  "Mamá Mamá, que me quemé que me quemé. Que te quete? Que te queteeeee???",
  "Cierra los ojos un segundo: imagina que te estoy dando un abrazo larguíííísiiiiimo.",
  "Perrrooooooo Sancheeeeeeeeee",
  "Espero que hoy te pase algo bonito. Y sino, te guardo yo algo bonito para cuando vuelvas.",
  "Te quiero en España, en Australia y en cualquier coordenada del planeta.",
  "Tengo muchas ganas de escuchar todas tus historias. No te dejes ninguna.",
  "Eres mi hogar favorito, incluso cuando mi hogar está a miles de kilómetros.",
  "Si hoy me echas de menos, estamos empatados. Yo también lo hago.",
  "Un día menos. Un abrazo más cerca.",
  "Ojalá pudiera darte un beso en la frente y decirte que todo va a ir bien.",
  "No sabes la sonrisa que se me pone cuando pienso en ti.",
  "Te prometo darte todos estos abrazos pendientes. Ve haciendo sitio!!",
  "No sabes cuánto echo de menos dormir y que me abraces como a mí me gusta.",
  "Eres el amor de mi vida.",
  "Gracias por quedarte a pesar de todo.",
  "Tonto quien lo lea",
  "Envíame un mensaje ahora mismoooooooo.",
  "No sé cuánto quedará para vernos, pero ya es menos que mañana!!!!",
  "Nos vemos pronto.",
  "Si lees esto, la siguente cita la piensas tú ;P No hagas trampaaa!!!!",
  "Te guardo todos los besos que no te puedo dar hoy :(",
  "Aprovecha para echarme de menos que luego te vas a hartar de mi jejej",
  "Si lees esto hazme un bizum.",
  "Lo que más echo de menos son tus abrazos mi amor.",
  "No olvides que tienes a alguien al otro lado del mundo que está pensando en ti jijiji.",
  "Confío tanto en nosotros jope, podemos con todo esto.",
  "Si algún día estamos un poquito enfadados, acuérdate de nosotros.",
  "Sin ti no soy nada.",
  "La vida es más bonita a tu ladito.",
  "Te amooooooooooooo.",
  "Cuando vuelva tenemos que recuperar todos los cafés, paseos y abrazos pendientes pofavooooo.",
  "Siempre le daré gracias a la vida por ponerte a ti a mi lado.",
  "Dale un besito al Sort, al Timmy, a la Mima, a la Tuja, a la Lucy, al Foski y a tu mami de mi parte. (Y el más grande para ti).",
  "Eres mi pilar.",
  "Espero que esta pequeña web te haga sentir un poquito más cerca de mí.",
  "Cuéntame un chiste ahora mismo!!!",
  "Si hoy necesitas una señal: te quiero más que a nadie.",
  "Te echo de menos </3.",
  "Estoy haciendo esto un 17/12/2026 y ya me pongo triste al pensar en no estar contigo tanto tiempo :(",
  "Cuídatee mucho mi niño bonito",
  "Mi Daniiii el más bonitoooooo",
  "Ven a verme ya jopetalines",
  "La distancia no tiene ni idea de con quién se ha metido.",
  "Cuéntame algo que te haya pasado hoy va ajaja.",
  "No sé qué estarás haciendo ahora, pero espero que estés sonriendo.",
  "Qué suerte tenerte mi amor.",
  "Mi cuchicuuuuuuuu.",
  "Espero que tengas un día geniaaaal.",
  "Te amo tantooooooo",
  "Llámame cuando quieras, lo estaré esperando ;)",
  "Solo piensa lo guay que va a ser cuando nos volvamos a ver!!!!!",
  "Ya queda menos para vivir juntitoooooos :D",
  "Tú ya eres para siempre mío.",
  "Te echo de menos cada día.",
  "A veces lo más bonito de un viaje es saber quién te espera al volver.",
  "Estoy deseando que llegue el día de volver a decirte todas estas cosas sin una pantalla de por medio.",
  "Eres el más bonito del mundo mundial!!!",
  "Cómete una tortilla de patatuskas a mi salud.",
  "Escucha alguna cancion que te recuerde a mí y dímelo:)",
  "Es que pienso en ti y me pongo taaaaan contenta de que seas tú mi novio mi futuro marido y mi todooooo AAAAAA.",
  "Siempre hablo de ti, debo ser más pesada ajaajajajja.",
  "Este mensaje es una excusa para recordarte que te quiero.",
  "Te quiero, te admiro y estoy deseando verte.",
  "Un día más cerca de nuestro abrazo SIIIIUUUUUU",
  "Si has llegado hasta aquí, misión cumplida: ya tienes un beso mío.",
  "Espero que mires mucho esta web eh ratoncito que me la he currao😎.",
  "No importa dónde estemos: siempre seremos tú y yo.",
  "Espero que hoy me hayas echado de menos aunque sea un poquito jijiji.",
  "Tengo muchas ganas de volver a despertarme a tu ladito.",
  "Qué ganas de contarte cualquier tontería en persona y no por WhatsApp.",
  "Acuérdate de que tienes una novia en Australia que te quiere muchísimoooo.",
  "Hoy me he acordado de ti unas 847 veces. Lo normal vamos.",
  "No te acostumbres demasiado a dormir sin mí eh.",
  "Se está a gusto teniendo toda la cama para ti? Pues no te acostumbres 😘.",
  "Me encantaría poder aparecer un ratito por España, darte un beso y volverme. Aunque seguramente me quedaría.",
  "Espero que estés cuidando bien de ti, que si no me enfado desde Australia.",
  "Qué ganas de volver a darte la mano por la calle jope.",
  "Hoy toca videollamada sí o sí, que tengo muchas cosas que contarte.",
  "Te quiero muchísimo mi niño. Qué suerte la mía de tenerte.",
  "Me debes muchísimos mimos. Voy apuntando todos en una lista.",
  "No te imaginas las ganas que tengo de volver a compartir una cama contigo (aunque la ocupes toda).",
  "A veces me gustaría poder enseñarte en persona todas las cosas bonitas que estoy viendo aquí.",
  "Espero que estés teniendo muchos días bonitos aunque yo no esté ahí para compartirlos contigo.",
  "Cuando vuelva tenemos que hacer una de esas citas tontas nuestras que tanto me gustan.",
  "Me hace muchísima ilusión pensar en todo lo que nos queda por vivir juntitos.",
  "Ojalá pudiera darte un beso de buenas noches y otro de buenos días. Y alguno más entre medias.",
  "Gracias por hacer que irme tan lejos no dé tanto miedo. Te quiero con todo mi corazón."
];

const DIAS_POR_MISION = 7;

const misiones = [ 
  ["La foto que me falta", "Busca una foto nuestra que tengas guardada y que no hayamos mirado en mucho tiempo. Cuéntame qué recuerdas de ese momento.", 0],

  ["Un paseo por nosotros", "Sal a dar un paseo por algún sitio que te guste y mándame fotos de lo que vayas viendo. Quiero sentir que estoy paseando contigo.", 1],

  ["Expediente Dani", "Describe nuestra relación como si fueras el presidente de la comunidad de Aquí no hay quien viva. Necesito un informe serio y profesional.", 2],

  ["El reportero de España", "Cuéntame tres cosas que hayan pasado hoy en tu día. Quiero el resumen completo, incluso los detalles más insignificantes.", 3],

  ["El restaurante pendiente", "Elige un restaurante al que quieras llevarme cuando vuelva. Sea cuando sea, celebraremos tu cumple, así que escoge bien. Muchas felicidades mi amor ❤️.", 4],

  ["Un día conmigo", "Descríbeme cómo sería tu día ideal si yo estuviera ahora mismo contigo. Desde que nos despertamos hasta que nos dormimos.", 5],

  ["El detective", "Encuentra algo por casa que te recuerde a mí y mándame una foto. Quiero saber qué historia hay detrás.", 6],

  ["Banda sonora", "Elige una canción que te recuerde a nosotros últimamente. Luego me cuentas por qué la has elegido.", 700],

  ["El reto de la imitación", "Imita alguna frase, gesto o manía mía y grábate. Quiero comprobar si todavía te acuerdas de cómo soy.", 0],

  ["La pregunta prohibida", "Hazme tres preguntas que siempre hayas querido hacerme, pero que nunca se te hayan ocurrido.", 0],

  ["Turista en tu propia ciudad", "Visita un sitio de España al que nunca hayas ido y mándame fotos. Quiero descubrir lugares nuevos a través de ti.", 0],

  ["El top 5", "Haz un top 5 de tus momentos favoritos conmigo. No vale repetir los típicos, quiero ver si coincidimos.", 0],

  ["El crítico gastronómico", "Prepara o compra algo que te guste mucho, hazle una foto y escribe una crítica gastronómica como si fueras de MasterChef.", 0],

  ["Mensaje sorpresa", "Grábame un audio contándome algo bonito que hayas pensado sobre nosotros últimamente y que todavía no me hayas dicho.", 0],

  ["La misión musical", "Mándame una canción que creas que todavía no conozco y que debería escuchar sí o sí.", 0],

  ["El futuro nos espera", "Imagina cómo será nuestra vida dentro de un año. Dime tres cosas que te gustaría que hubieran pasado.", 0],

  ["Mi pequeño cotilla", "Cuéntame tres cotilleos de tu semana. Pueden ser de amigos, trabajo, familia o cualquier drama que merezca ser investigado.", 0],

  ["La cita a distancia", "Organiza una cita para los dos. Esta vez te encargas tú de elegir el plan, la hora y todos los detalles.", 0],

  ["El recuerdo inesperado", "Cuéntame un momento nuestro que recuerdes muchísimo y que creas que yo ya he olvidado.", 0],

  ["El reto de los vídeos", "Graba tres vídeos cortitos durante la semana enseñándome momentos aleatorios de tu día a día. Sin prepararlos demasiado.", 0],

  ["Tres razones", "Dime tres pequeñas cosas que hago y que te encantan, aunque quizás nunca me las hayas dicho.", 0],

  ["La cápsula del tiempo", "Escribe un pequeño mensaje sobre cómo estamos ahora y guárdalo. Lo leeremos juntos cuando volvamos a estar cerca.", 0],

  ["El interrogatorio", "Prepara cinco preguntas de '¿qué prefieres?' para jugar juntos. Algunas fáciles y otras que puedan acabar en una discusión absurda.", 0],

  ["Un detalle inesperado", "Prepara algo pequeño para sorprenderme esta semana. No hace falta que sea material, lo importante es el detalle.", 0],

  ["El ranking polémico", "Haz un ranking de nuestros cinco momentos más divertidos y defiende tus elecciones. No se aceptan reclamaciones.", 0],

  ["La confesión", "Cuéntame algo que eches de menos de mí y que no sea lo típico. Quiero detalles.", 0],

  ["El museo de Dani", "Elige tres objetos que tengas cerca y que te recuerden a mí o a algún momento nuestro. Explícame su historia.", 0],

  ["El vale especial", "Regálame un vale para hacer algo juntos cuando vuelva. Puede ser cualquier cosa, pero tendrás que cumplirlo.", 0],

  ["La playlist oficial", "Crea una playlist con cinco canciones que representen nuestra historia y ponle un nombre especial.", 0],

  ["El plan secreto", "Piensa una sorpresa que te gustaría prepararme cuando vuelva. No tienes que hacerla todavía, pero quiero saber de qué va.", 0],

  ["El protagonista", "Haz una foto de algo que te haya hecho sonreír hoy. Quiero ver las pequeñas cosas que hacen que tu día sea especial.", 0],

  ["Si estuviéramos juntos...", "Describe qué estaríamos haciendo ahora mismo si yo estuviera en España contigo. Quiero todos los detalles.", 0],

  ["El reto de los recuerdos", "Dime cinco cosas de nuestra relación que te gustaría que nunca cambiasen.", 0],

  ["Una cita pendiente", "Elige una actividad que nunca hayamos hecho juntos y que quieras probar conmigo. Tiene que ser algo que podamos cumplir.", 0],

  ["Lo que he aprendido", "Dime tres cosas que hayas aprendido sobre ti o sobre nuestra relación durante este tiempo separados.", 0],

  ["La carta de amor", "Escríbeme unas líneas explicándome qué es lo que más te gusta de lo que estamos construyendo juntos.", 0],

  ["El abrazo pendiente", "Describe cómo te imaginas nuestro próximo abrazo. Tienes que recrearte en los detalles, no vale responder simplemente 'muy fuerte'.", 0],

  ["El último informe", "Haz un resumen de todo lo que has vivido mientras he estado fuera. Quiero anécdotas, cotilleos, momentos buenos y malos y absolutamente todo.", 0],

  ["Cuenta atrás", "Haz una lista de diez cosas que quieres hacer conmigo cuando vuelva. Elige cuál será la primera y justifica tu decisión.", 0]
].map((mission, i) => [mission[0], mission[1], i * DIAS_POR_MISION]);

const plans = [
  ["Noche de preguntas", "Preparamos preguntas para hacernos mutuamente: algunas profundas, otras divertidas y otras un poquito comprometidas. ¡La idea es descubrir cosas nuevas del otro!"],

  ["Cita de cocina", "Elegimos una receta y cocinamos lo mismo cada uno desde su casa. Aunque está claro quien lo hará mejor..."],

  ["Noche de juegos", "Jugamos juntos a algún juego online. Escoge cuál!"],

  ["Cita de recuerdos", "Elegimos fotos y vídeos de nuestros momentos juntos y los vemos mientras recordamos anécdotas, viajes y momentos especiales."],

  ["Cita de cine", "Elegimos una película que nos guste a los dos y la vemos a la vez. A ver quién se ríe más o quién llora primero."],

  ["Nuestra lista de sueños", "Creamos una lista compartida con todas las cosas que queremos hacer juntos: viajes, experiencias, restaurantes, aventuras y pequeños caprichos."],

  ["Cita sorpresa", "Cada uno prepara una pequeña sorpresa para el otro: puede ser una carta, una playlist, un vídeo, un dibujo o cualquier detalle especial."],

  ["Un día en tu vida", "Nos grabamos pequeños vídeos durante nuestro día y se los enviamos al otro. Así podemos compartir momentos cotidianos y sentirnos un poquito más cerca."]
];

const colors = [
  "#a66d56", // Acento
  "#b98b82", // Rosa empolvado
  "#965e49", // Marrón rosado
  "#c79b92", // Rosa suave
  "#d0aaa2", // Rosa claro
  "#8f6257", // Tierra suave
  "#d8bab4", // Nude rosado
  "#efe3dc"  // Crema rosada
];

const capitulosAbiertos = JSON.parse(localStorage.getItem("dt_capitulos") || "[]");

function actualizarCuentaAtras() {
  const ahora = new Date();
  const destino = new Date(`${FECHA_REGRESO}T00:00:00`);
  let diferencia = Math.max(0, destino - ahora);
  const dias = Math.floor(diferencia / 86400000); diferencia %= 86400000;
  const horas = Math.floor(diferencia / 3600000); diferencia %= 3600000;
  const minutos = Math.floor(diferencia / 60000); diferencia %= 60000;
  const segundos = Math.floor(diferencia / 1000);
  const el = document.getElementById("countdown");
  if (el) el.innerHTML = `<div><strong>${dias}</strong><span>DÍAS</span></div><div><strong>${String(horas).padStart(2,"0")}</strong><span>HORAS</span></div><div><strong>${String(minutos).padStart(2,"0")}</strong><span>MIN</span></div><div><strong>${String(segundos).padStart(2,"0")}</strong><span>SEG</span></div>`;
  document.getElementById("returnDate").textContent = `Reencuentro previsto: ${formatoFecha(fechaLocal(FECHA_REGRESO))}`;
}
actualizarCuentaAtras(); setInterval(actualizarCuentaAtras, 1000);

function actualizarRelojes() {
  const ahora = new Date();
  const zonas = [
    ["spainTime", "spainDate", "Europe/Madrid", "es-ES"],
    ["melbourneTime", "melbourneDate", "Australia/Melbourne", "es-AU"],
    ["brisbaneTime", "brisbaneDate", "Australia/Brisbane", "es-AU"]
  ];

  zonas.forEach(([timeId, dateId, zone, locale]) => {
    const hora = ahora.toLocaleTimeString(locale, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    const fecha = ahora.toLocaleDateString(locale, {
      timeZone: zone,
      weekday: "long",
      day: "numeric",
      month: "long"
    });
    const timeElement = document.getElementById(timeId);
    const dateElement = document.getElementById(dateId);
    if (timeElement) {
      timeElement.textContent = hora;
      timeElement.dateTime = ahora.toISOString();
    }
    if (dateElement) dateElement.textContent = fecha;
  });

  const diferencia = document.getElementById("timezoneDifference");
  if (diferencia) {
    diferencia.textContent = "Cada reloj muestra la hora local actual. La diferencia cambia con el horario de verano.";
  }
}
actualizarRelojes();
setInterval(actualizarRelojes, 1000);

let ultimoMensaje = Number(localStorage.getItem("dt_ultimo_mensaje") || -1);
function mostrarMensaje() {
  let index = Math.floor(Math.random() * mensajes.length);
  if (mensajes.length > 1 && index === ultimoMensaje) index = (index + 1 + Math.floor(Math.random() * (mensajes.length - 1))) % mensajes.length;
  ultimoMensaje = index; localStorage.setItem("dt_ultimo_mensaje", String(index));
  document.getElementById("messageText").textContent = `“${mensajes[index]}”`;
  document.getElementById("messageSignature").textContent = "Con amor, Teia ♡";
  document.getElementById("messageCount").textContent = `Mensajito ${index + 1} de ${mensajes.length} · Siempre puedes volver a pedir otro.`;
}
document.getElementById("messageButton").addEventListener("click", mostrarMensaje);

function renderMisiones() {
  const elapsed = diasDesdeSalida();
  const container = document.getElementById("missionList");
  container.innerHTML = "";
  misiones.forEach(([title, desc, day], i) => {
    const unlocked = elapsed >= day;
    const item = document.createElement("article");
    item.className = `mission ${unlocked ? "" : "locked"}`;
    item.innerHTML = `<span class="mission-number">${String(i+1).padStart(2,"0")}</span><div><h3>${unlocked ? title : "Misión por desbloquear"}</h3><p>${unlocked ? desc : `Se desbloquea el ${formatoFecha(new Date(fechaLocal(FECHA_SALIDA).getTime() + day*MS_DIA))}`}</p></div>`;
    container.appendChild(item);
  });
}

const capitulos = [
  {
    titulo: "El comienzo de esta aventura",
    descripcion: "Todo empieza aquí ❤️",
    dia: 0,
    contenido: [
      {
        titulo: "Una pequeña introducción",
        texto: "He creado este pequeño rincón para que, aunque estemos a miles de kilómetros, tengamos algo que compartir. Quiero que estos meses tengan recuerdos, sorpresas y momentos nuestros. Porque estar lejos no significa dejar de vivir cosas juntos."
      },
      {
        titulo: "Nuestro punto de partida",
        texto: "Una foto para recordar dónde empezó todo.",
        imagen: "assets/fotos/capitulos/foto1.jpg"
      }
    ],
    sorpresa: "Si tuviera que volver a elegir, volvería a elegirte a ti."
  },

  {
    titulo: "Nuestra pequeña historia",
    descripcion: "Un montón de momentos que son nuestros.",
    dia: 31,
    contenido: [
      {
        titulo: "¿Te acuerdas de...?",
        texto: "Contigo todo es especial, desde nuestros primeros planes hasta las tonterías que solo nosotros entendemos (que no son pocas)."
      },
      {
        titulo: "Un recuerdo especial",
        texto: "Este día siempre me sacará una sonrisa. Te amooooooo.",
        imagen: "assets/fotos/capitulos/foto2.jpg"
      },
      {
        titulo: "Otro de nuestros momentos",
        texto: "Ojalá pudiéramos repetirlo ahora mismo. A ver si te acuerdas dónde es!!!",
        imagen: "assets/fotos/capitulos/foto3.jpg"
      }
    ],
    sorpresa: "Me has hecho feliz desde el primer día. Gracias por ser tú."
  },

  {
    titulo: "Nuestra banda sonora",
    descripcion: "Hay canciones que tienen nuestra historia.",
    dia: 59,
    contenido: [
      {
        titulo: "Nuestra música",
        texto: "A veces escucho una canción y automáticamente me acuerdo de ti. He querido guardar algunas de ellas aquí porque también forman parte de nuestra historia."
      },
      {
        titulo: "Nuestra canción",
        texto: "Esta siempre me recordará a ti.",
        enlace: "https://open.spotify.com/intl-es/track/7e9ECeswuPlEwVFNiFOXv4?si=87cba0c87d43499c",
        nombre: "Escuchar nuestra canción ♫"
      },
      {
        titulo: "Una canción para ti",
        texto: "Esta me hace pensar especialmente en ti.",
        enlace: "https://open.spotify.com/intl-es/track/1fvBJjZxO87mIIv1vfpznW?si=16bede08ec574d8f",
        nombre: "Escuchar otra canción ♫"
      }
    ],
    sorpresa: "Dale al play y acuérdate de mí un poquito."
  },

  {
    titulo: "Todo lo que nos queda por vivir",
    descripcion: "Todavía nos quedan mil aventuras.",
    dia: 90,
    contenido: [
      {
        titulo: "Nuestra lista de deseos",
        texto: "Hay muchísimas cosas que quiero hacer contigo. Algunas serán grandes aventuras y otras serán simplemente planes normales que, contigo, serán especiales."
      },
      {
        titulo: "Cosas que tenemos pendientes",
        items: [
          "Hacer una competición de crossfit juntos.",
          "Probar un restaurante nuevo.",
          "Hacer una escapada improvisada.",
          "Ver un atardecer juntos (amanecer no, que ya sé como eres...).",
          "Perdernos por una ciudad que no conocemos.",
          "Tener un domingo entero en nuestra casita.",
          "Obviamente, CASARNOOOOOOOS!!!!"
        ]
      }
    ],
    sorpresa: "Todos estos planes tienen algo en común: quiero hacerlos contigo."
  },

  {
    titulo: "Las cosas que me encantan de ti",
    descripcion: "Por si alguna vez se te olvida.",
    dia: 120,
    contenido: [
      {
        titulo: "Podría hacer una lista infinita...",
        texto: "He querido guardar algunas de las cosas que más me gustan de ti. Algunas son importantes y otras son pequeñas tonterías que seguramente ni siquiera sabes que me encantan."
      },
      {
        titulo: "Algunas de mis razones",
        items: [
          "Tu manera de hacerme reír.",
          "Cómo me miras.",
          "Las tonterías que dices (aunque a veces me canse de tus bromitas).",
          "Lo bien que me haces sentir.",
          "Tu forma de cuidarme.",
          "Que puedo ser yo misma contigo.",
          "Todas esas pequeñas manías que tienes.",
          "Que me escuchas incluso cuando digo tonterías.",
          "Que me haces sentir especial.",
          "Que me quieres tal y como soy (no????).",
          "Que me haces sentir que todo es posible.",
          "Que me haces sentir que estoy en casa, incluso estando lejos."
        ]
      }
    ],
    sorpresa: "Y podría seguir... pero prefiero seguir descubriendo cosas que me encanten de ti durante muchísimo tiempo."
  },

 {
  titulo: "Pequeñas cosas que me recuerdan a ti",
  descripcion: "Estás en todas partes, aunque no estés aquí. ❤️",
  dia: 151,
  contenido: [
    {
      titulo: "Me acuerdo de ti cuando...",
      texto: "Cuando escucho una canción que te gustaría, cuando veo algo que sé que te haría gracia, cuando pasa alguna tontería que necesito contarte o cuando veo una pareja haciendo algún plan que me gustaría hacer contigo. Al final, estás presente en casi todos los momentos de mi día. Te amo."
    },
    {
      titulo: "Las pequeñas cosas",
      texto: "Echo de menos cosas que quizás parecen insignificantes: tus abrazos, tus bromas malas, dormir juntos, hacer cualquier plan improvisado, molestarte un poquito y simplemente tenerte cerca."
    },
    {
      titulo: "Una cosa que quiero que sepas",
      texto: "Aunque ahora no podamos compartir todas esas pequeñas cosas en persona, sigo encontrando mil maneras de sentirte cerca. Y tengo muchísimas ganas de volver a compartirlas contigo."
    }
  ],
  sorpresa: "Ojalá pudiera aparecer ahora mismo y darte un beso enooooorme ❤️"
},

  {
    titulo: "Por si hoy me echas de menos",
    descripcion: "Un poquito de mí, cuando lo necesites.",
    dia: 181,
    contenido: [
      {
        titulo: "Para cuando tengas un mal día",
        texto: "Recuerda que no tienes que poder con todo siempre. Estoy aquí, incluso cuando no pueda darte un abrazo."
      },
      {
        titulo: "Para cuando me eches de menos",
        texto: "Yo también te echo de menos. Piensa en todo lo que nos espera cuando volvamos a estar juntos."
      },
      {
        titulo: "Para cuando necesites reírte",
        texto: "Piensa en alguna de nuestras tonterías. Seguro que hay alguna que todavía consigue hacerte reír."
      }
    ],
    sorpresa: "Este mensaje viene acompañado de un abrazo enorme que tendrás que cobrar en persona!!!"
  },

  {
    titulo: "Nuestro futuro",
    descripcion: "Todo lo que todavía está por venir.",
    dia: 212,
    contenido: [
      {
        titulo: "Dentro de un tiempo...",
        texto: "Me gusta imaginar todas las cosas que todavía nos quedan por vivir. Los viajes, las rutinas, las aventuras, las comidas juntos y hasta los días aburridos."
      },
      {
        titulo: "Una carta para nuestro futuro",
        texto: "Espero que cuando leas esto podamos mirar atrás y sentirnos orgullosos de cómo hemos llevado todo este tiempo. Que nos demos cuenta de que la distancia fue solo una etapa más de nuestra historia."
      }
    ],
    sorpresa: "Una pregunta para ti: ¿cómo te imaginas nuestra vida dentro de cinco años?"
  },

  {
  titulo: "La recta final",
  descripcion: "Ya casi puedo volver a estar a tu ladito.",
  dia: 243,
  contenido: [
    {
      titulo: "Cuánto hemos vivido...",
      texto: "Parece mentira que hayan pasado tantos meses desde que empezó esta aventura. Ha habido días más fáciles y otros en los que te habría dado lo que fuera por tenerte cerquita. Pero hemos seguido compartiendo nuestras cosas, nuestras tonterías, nuestras llamadas y nuestras ganas de volver a estar juntos. Y estoy muy orgullosa de nosotros."
    },
    {
      titulo: "Ya queda muy poquito",
      texto: "Si todo va bien, dentro de nada estaré de vuelta. Y si las cosas se complican un poquito, como mucho nos quedarán dos semanitas más. DOS SEMANAS!!! Después de todo este tiempo, eso no es nada. Tengo unas ganas increíbles de volver a abrazarte, darte besitos y contarte mil cosas en persona."
    },
    {
      titulo: "Esto no acaba aquí",
      texto: "Aunque termine esta aventura en Australia, nuestra historia sigue. Nos quedan muchísimos viajes, planes, domingos de sofá, restaurantes por probar, risas y una vida entera de cosas por compartir. Esto solo habrá sido una etapa más de todas las que nos quedan."
    }
  ],
  sorpresa: "Ve preparando los brazos porque pienso recuperar TODOS los abrazos pendientes. Te quiero muchísimo, mi Dani. Ya casi estoy en casita. ❤️"
},
  {
    titulo: "El final de la distancia",
    descripcion: "El último capítulo de esta aventura. ❤️",
    dia: 261,
    contenido: [
      {
        titulo: "Lo hemos conseguido",
        texto: "Han sido meses de videollamadas, mensajes, horarios complicados, ganas de abrazarnos y muchísima paciencia. Pero aquí estamos. Hemos llegado hasta el final de esta etapa. Muchas gracias por no rendirte nunca y por seguir eligiéndome cada día."
      },
      {
        titulo: "Todo lo que hemos vivido",
        texto: "Quiero que recuerdes que, incluso estando lejos, hemos seguido compartiendo momentos, creando recuerdos y eligiéndonos cada día."
      },
      {
        titulo: "Y ahora...",
        texto: "Se acabaron las cuentas atrás. Ahora toca disfrutar de todo lo que llevamos tanto tiempo esperando."
      }
    ],
    sorpresa: "Gracias por hacer que incluso la distancia haya merecido la pena. Te quiero. ❤️"
  }
];

function renderCapitulos() {
  const elapsed = diasDesdeSalida();
  const container = document.getElementById("chapterGrid");

  container.innerHTML = "";

  capitulos.forEach((capitulo, i) => {
    const unlocked = elapsed >= capitulo.dia;

    const date = new Date(
      fechaLocal(FECHA_SALIDA).getTime() +
      capitulo.dia * MS_DIA
    );

    const item = document.createElement("article");

    item.className = `chapter ${unlocked ? "" : "locked"}`;

    item.innerHTML = `
      <span class="lock">${unlocked ? "✉" : "🔒"}</span>

      <div>
        <p class="chapter-date">
          ${unlocked ? "YA PUEDES ABRIR · " : "SE ABRE · "}
          ${formatoFecha(date)}
        </p>

        <h3>
          ${unlocked ? capitulo.titulo : `Sobre ${String(i + 1).padStart(2, "0")}`}
        </h3>

        <p>
          ${unlocked ? capitulo.descripcion : "Una sorpresa está esperando dentro."}
        </p>
      </div>
    `;

    if (unlocked) {
      item.style.cursor = "pointer";

      item.addEventListener("click", () => {
        abrirCapitulo(i);
      });
    }

    container.appendChild(item);
  });
}


function abrirCapitulo(index) {
  const capitulo = capitulos[index];

  if (!capitulo || diasDesdeSalida() < capitulo.dia) return;

  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modalContent");

  let html = `
    <p class="eyebrow">CAPÍTULO ${String(index + 1).padStart(2, "0")}</p>
    <h3>${capitulo.titulo}</h3>
    <p><em>${capitulo.descripcion}</em></p>
  `;

  capitulo.contenido.forEach(bloque => {
    html += `
      <div class="chapter-content-block">
        <h4>${bloque.titulo}</h4>
        ${bloque.texto ? `<p>${bloque.texto}</p>` : ""}
    `;

    if (bloque.imagen) {
      html += `
        <img
          src="${bloque.imagen}"
          alt="${bloque.titulo}"
          class="chapter-image"
          width="100%"
        >
      `;
    }

    if (bloque.items) {
      html += `<ul>`;

      bloque.items.forEach(item => {
        html += `<li>${item}</li>`;
      });

      html += `</ul>`;
    }

    if (bloque.enlace) {
      html += `
        <a
          href="${bloque.enlace}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ♫ ${bloque.nombre}
        </a>
      `;
    }

    html += `</div>`;
  });

  html += `
    <div class="chapter-surprise">
      <p class="eyebrow">UNA PEQUEÑA SORPRESA ♡</p>
      <p>${capitulo.sorpresa}</p>
    </div>
  `;

  modalContent.innerHTML = html;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

renderMisiones(); renderCapitulos();

// Menú móvil y modal
document.getElementById("menuButton").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
function closeModal(){const m=document.getElementById("modal");m.classList.remove("open");m.setAttribute("aria-hidden","true");}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal();});

// Si abre la web antes del 13/01/2027, los contenidos programados permanecen bloqueados.

// Declare and initialize the spinning variable
let spinning = false;
let hasSpun = false;

// Select the button element
const button = document.querySelector("#spinButton"); // Replace "#spinButton" with the correct selector for your button

// Attach the spinTheWheel function to the button click event
button.addEventListener("click", spinTheWheel);


function drawWheel() {
  const canvas = document.getElementById("wheelCanvas");
  const ctx = canvas.getContext("2d");

  const numSlices = plans.length;
  const sliceAngle = (2 * Math.PI) / numSlices;
  const center = canvas.width / 2;
  const radius = center;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();

  // Centrar y girar la ruleta
  ctx.translate(center, center);
  ctx.rotate(rotation);

  for (let i = 0; i < numSlices; i++) {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Colores
      ctx.fillStyle = colors[i % colors.length];

      // Dibujar segmento
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fill();

      // Dibujar texto
      ctx.fillStyle = "#000";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.save();
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.fillText(plans[i][0], radius * 0.65, 0);
      ctx.restore();
  }

  ctx.restore();
}

// Call drawWheel when the page loads
document.addEventListener("DOMContentLoaded", () => {
  drawWheel();
});


function spinTheWheel() {
  if (spinning || hasSpun) return;

  spinning = true;
  hasSpun = true;
  button.disabled = true;
  button.textContent = "GIRANDO...";

  const winner = Math.floor(Math.random() * plans.length);
  const extraTurns = 6 + Math.floor(Math.random() * 3); // Add extra turns for spinning effect
  const slice = Math.PI * 2 / plans.length; // Calculate the angle of each slice

  const startRotation = rotation || 0;
  const pointerAngle = Math.PI * 3 / 2;
  const winnerAngle =
      (pointerAngle - (winner + 0.5) * slice + Math.PI * 2) %
      (Math.PI * 2);
  const targetRotation = Math.PI * 2 * extraTurns + winnerAngle;
  const finalRotation = startRotation + targetRotation;
  const duration = 4500;
  const startTime = performance.now();

  function animate(now) {
      const progress = Math.min((now - startTime) / duration, 1); // Progress between 0 and 1
      const ease = 1 - Math.pow(1 - progress, 4); // Ease-out effect

      rotation = startRotation + (finalRotation - startRotation) * ease; // Update rotation
      drawWheel(); // Redraw the wheel with the updated rotation

      if (progress < 1) {
          requestAnimationFrame(animate); // Continue the animation
      } else {
          rotation = finalRotation % (Math.PI * 2); // Normalize the rotation
          drawWheel(); // Final draw to ensure the wheel stops at the correct position

          // Display the result
          result.innerHTML = `
              <span>NUESTRA PRÓXIMA CITA ♡</span>
              <h3>${plans[winner][0]}</h3>
              <p>${plans[winner][1]}</p>
              <p><strong>La distancia no nos quita las citas, mi cuchicú.</strong></p>
          `;

          spinning = false;
          button.disabled = true;
          button.textContent = "YA HAS GIRADO ♡";
      }
  }

  requestAnimationFrame(animate);
}

