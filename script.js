let intentos = 0;
let actual = 0;

function n(t) {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
}

function verificarAcceso() {
  const nombre = n(nombreEl.value);
  const signo = n(signoEl.value);
  const novio = n(novioEl.value);
  const cumple = cumpleEl.value;

  if (
    (nombre === "abigail" || nombre === "ailen") &&
    signo === "acuario" &&
    cumple === "2007-02-04" &&
    novio === "bryan"
  ) {
    document.getElementById("bgMusic").play();
    login.style.display="none";
    quiz.classList.remove("hidden");
    cargarPregunta();
  } else {
    error.innerText="Tu no eres mi amorcito,fuera de aqui 💔";
  }
}

const login = document.getElementById("login");
const quiz = document.getElementById("quiz");
const nombreEl = document.getElementById("nombre");
const signoEl = document.getElementById("signo");
const novioEl = document.getElementById("novio");
const cumpleEl = document.getElementById("cumple");
const error = document.getElementById("error");
const preguntas = [

{
p:"¿Dónde fue nuestro primer beso?",
img:"img1.jpeg",
o:["En un callejón","En la universidad","En un parque","No nos besamos"],
c:0,
b:"Nuestro primer beso fue en un callejón… ahí nació el rumbo de nuestras vidas... que cambió todo para bien. <3",
m:"Oye… ¿en serio no recuerdas dónde fue? :("
},

{
p:"¿En qué videojuego siempre competimos tú y yo?",
img:"img2.jpeg",
o:["R.E.P.O.","Mobile Legends","Roblox","Guitar Hero 3"],
c:3,
b:"Ay mi amor...siempre competimos en este juego porque tanto como a ti y a mi nos gusta demasiado. . .me gusta jugar y pasar tiempo a tu lado♥",
m:"Oye amor… ¿eres tú? :("
},

{
p:"¿Dónde fue la primera vez que hicimos el amor?",
img:"img3.jpeg",
o:[
"Fuimos al cine",
"Fuimos a un alojamiento",
"Nunca pasó nada",
"Fuimos a una sauna"
],
c:1,
b:"Ese día tanto como tú y yo estábamos nerviosos....de saber si uno coordinaba con el otro...de saber si podíamos y queríamos llegar al sig. Paso...de ver si era mutuo lo de tu y yo...pero al final coordinamos y nos dejamos llevar en ese día lleno de pasión y dejamos que nuestros cuerpos se toquen por primera vez más de lo normal...",
m:"oye como no vas a recordar eso... eres tu?"
},

{
p:"¿Cuándo es el cumpleaños de Bryan?",
img:"img4.jpeg",
o:[
"10 de marzo de 2006",
"17 de abril de 2006",
"3 de febrero de 2006",
"5 de enero de 2006"
],
c:2,
b:"De mucha casualidad de la vida...yo cumplo años un día antes que tú....el destino eligió que estemos juntos y lo estamos,te amo tanto mi amor ❤️",
m:"hey...bueno supongo que quiza te olvidaste..."
},

{
p:"En las máquinas arcade, ¿qué me gusta jugar?",
img:"img5.jpeg",
o:[
"Metal Slug",
"Pump It Up",
"Juego de zombies",
"Futbolín"
],
c:1,
b:"Pues sip,me gusta mucho la máquina de baile,antes entrenaba para participar en torneos Pero nunca me animé porque no ví que mejoraba y deje morir mi sueño...porque ahora volvio a nacer mi sueño y mi nuevo sueño es que tu y yo lleguemos a formar una familia. . .♥",
m:"pero si sabes que me gusta usar la maquina de baile... "
},

{
p:"fue algo que yo perdí...",
img:"img6.jpeg",
o:[
"Dinero",
"Celular",
"Paraguas",
"Camisa a cuadros"
],
c:2,
b:"Y todo por un descuido....estaba en el mini buscando pasaje y como estaba vacío y yo estaba apurado,no había nadie que me diga que me lo olvide....adiós mi pequeño amigo..",
m:"No… no fue eso"
},

{
p:"¿Por qué lloré frente a ti por primera vez?",
img:"img7.jpeg",
o:[
"Una infidelidad",
"Perder a mi mamá. . .",
"Perder una materia",
"Pensamientos negativos. . ."
],
c:3,
b:"Sigo luchando con eso… pero contigo nunca me siento solo amor...por favor nunca dejes de amarme...",
m:"No… eres tu abi?"
},

{
p:"¿Por qué fui por primera vez a tu casa y me quedé a dormir?",
img:"img8.jpeg",
o:[
"Tarea juntos",
"Acompañarte a una fiesta",
"Confesar a tus padres que ya somos novios",
"comprar algo a tus padres"
],
c:1,
b:"Fue el momento perfecto… y un golazo para dar el siguiente paso ♥",
m:"Eso no fue lo que pasó"
},

{
p:"¿Cuál fue el primer regalo de amor que te di?",
img:"img9.jpeg",
o:[
"Tocar canciones",
"Un collar",
"Hacer el amor",
"Una carta"
],
c:0,
b:"Quería tocar algo para ti ese dia… y tocar tu corazón ❤️",
m:"No… ese recuerdo es especial"
},

{
p:"Sin importar todo… ¿quieres pasar el resto de tu vida conmigo?",
img:"img10.jpeg",
o:[
"Sí. . .  ",
"No. . .  "
],
c:0,
b:"Eres tú, Abi… el amor de mi vida ♥",
m:"💔… adiós"
}

];

function cargarPregunta() {
  const q = preguntas[actual];
  imagen.src = q.img;
  pregunta.innerText = q.p;
  opciones.innerHTML="";
  mensaje.innerText="";
  siguiente.classList.add("hidden");

  q.o.forEach((op,i)=>{
    const b=document.createElement("button");
    b.className="opcion";
    b.innerText=op;
    b.onclick=()=>responder(i);
    opciones.appendChild(b);
  });
}

function responder(i) {
  const q = preguntas[actual];

  if (i === q.c) {
    mensaje.innerText = q.b;
  } else {
    intentos++;
    mensaje.innerText = q.m;

    
    if (intentos >= 4 || (actual === preguntas.length - 1 && i !== q.c)) {
    
      quiz.style.display = "none";

    
      const finalMaloDiv = document.createElement("div");
      finalMaloDiv.id = "finalMalo";
      finalMaloDiv.className = "final";
      finalMaloDiv.innerHTML = `<h1>💔 Final Malo 💔</h1>
                                <p>Lo siento, pero tu no eres mi novia...o....si?... :"( </p>`;
      document.body.appendChild(finalMaloDiv);

      
      bgMusic.src = "MADGMVCLAIR-OBSCUR EXPEDI.mp3";
      bgMusic.loop = true; 
      bgMusic.play();

      return; 
    }
  }
  siguiente.classList.remove("hidden");
}


function siguientePregunta() {
  actual++;
  if (actual < preguntas.length) {
    cargarPregunta();
  } else {
    quiz.style.display="none";
    document.getElementById("finalFeliz").classList.remove("hidden");
    iniciarFinalFeliz();

  }
}
setInterval(() => {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerText = "❤️";
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = (4 + Math.random() * 4) + "s";
  document.body.appendChild(h);

  setTimeout(() => h.remove(), 8000);
}, 500);
quiz.style.opacity = 0;
setTimeout(() => {
  cargarPregunta();
  quiz.style.opacity = 1;
}, 200);

 let totalImagenes = 75;
let imgActual = 1;

function iniciarFinalFeliz() {
  const cont = document.getElementById("galeria");

  setInterval(() => {
    const img = document.createElement("img");
    img.src = `imgs/foto${imgActual}.jpeg`;
    img.className = "final-img";

    img.style.top = Math.random() * 70 + 10 + "%";

    cont.appendChild(img);

    setTimeout(() => img.remove(), 9000);

    imgActual++;
    if (imgActual > totalImagenes) imgActual = 1;
  }, 950);
}
const bgMusic = document.getElementById("bgMusic");

const playlist = [
  "Videoclub - Amour Plastique ⧸⧸ Español.mp3",
  "Make You Mine - PUBLIC.mp3",
  "Videoclub - Roi (Sub. Español + Francés).mp3"
];

let currentSong = 0;

function playNextSong() {
  if(playlist.length === 0) return;

  bgMusic.src = playlist[currentSong];
  bgMusic.play();
}


bgMusic.onended = () => {
  currentSong++;
  if(currentSong >= playlist.length) currentSong = 0;
  playNextSong();
};


playNextSong();


