/* =====================================================
   EDITA AQUÍ: fotos, cartas y recuerdos
   ===================================================== */

// Número de fotos del árbol: fotos/arbol-01.jpg, arbol-02.jpg ... (se acomodan en filas 1, 2, 3, 4...)
const FOTOS_ARBOL = 10;

// Cartas de los regalos (separa párrafos con una línea en blanco)
const CARTAS = [
  { titulo: "Un poco de todo", texto: `Ese 08 de junio que nos hizo formar parte de la misma historia.

Ese hubo un antes y un despues para los dos, cambiamos tantas cosas. hemos compartido tanto y hemos vivido cosas que nunca habia imaginado. solo me queda agradecerte por cada cosa y momento que hemos compartido, por cada risa, por cada abrazo, cada beso y por como nuestros cuerpos se vuelven uno al hacer el amor. te amo y espero seguir en tu vida en cada momento, en cada pequeño o grande logro que tengas y cuando necesites a alguien siempre estare para ti, eres mi amor bonito y siempre quiero lo mejor para ti y nuestro futuro.` },
  { titulo: "Lo que más amo de ti", texto: `Me encantas, no se como explicarlo. Amo tu sonrisa, tus ojos me fascinan, tu cuerpo me vuelve loca, y tu sensibilidad me hace amarte más, eres muy tierno y tienes un corazon hermoso. Amo verte reir, cuando me miras con tu carita de perrito regañado, cuando pones esos ojos malvados de deseo hacia a mi, Amo todo de ti. solo me queda decir que me vuelves loca y ya no te veo lejos de mi.` },
  { titulo: "Mis deseos para nosotros", texto: `Deseo para nosotros un futuro lleno de amor, risas y momentos inolvidables. más que eso, cumplir nuestras metas individuales y juntas. contruir juntos nuestro futuro, nuestro exito, juntos agarrados de la mano apoyandonos mutuamente, amandonos y respetandonos siempre. quiero eso y más contigo.` },
  { titulo: "Gracias por estos 18 meses", texto: `Este tiempo que nos hemos dedicado solo quiero agradecerte por hacerme feliz todos los días y por ser la persona más importante en mi vida. por escucharme y estar para mi cuando lo necesito, TE AMO.` },
  { titulo: "Mi promesa para ti", texto: `Mi amor, prometo que siempre estare a tu lado en tus momentos buenos y los no tan buenos, amarte hasta viejos y trabajar duro por nuestros sueños, hacer una esposa, mejor amiga, confidente, amante y compañera.` },
  { titulo: "Un último regalo especial", texto: `Solo te dire que para el 24 tendras un detallito especial que te estara esperando, cuando regreses.` }
];

// Recuerdos de la galería
const RECUERDOS = [
  { foto: "fotos/recuerdo-01.jpeg", fecha: "Febrero 28 2025", titulo: "El comienzo de todo", texto: "Quién diría que aquella tarde sería el comienzo de todo. Desde que nos dimos la mano sentí algo especial. Pensé que había encontrado un amigo, sin imaginar que entre juegos y nuestro primer beso nacería una historia tan bonita." },
  { foto: "fotos/recuerdo-02.jpeg", fecha: "Junio 08 2025", titulo: "El nacimiento de nuestro amor", texto: "Ese si, que transformo todo lo que hemos contruido hoy, lleno de risas, momentos, malos entendidos,alegrias y mucho amor. gracias por este hermoso comienzo." },
  { foto: "fotos/recuerdo-03.jpeg", fecha: "Noviembre 24 2026", titulo: "Una chocoaventura", texto: "Nuestro primer viaje juntos, no lo puedo creer JAJAJ fue lo mas asombroso y loco que hecho, es un recuerdo que permanecera conmigo para siempre. y mas porque fue contigo mi cielo." },
  { foto: "fotos/recuerdo-04.jpeg", fecha: "Diciembre 07 2026", titulo: "Nuestra Noche de velitas", texto: "Esta noche fue muy especial, pedi por ti, nuestro futuro y las metas que tenemos juntos, te amo y espero que todos mis deseos se cumplan. pdta(puse esa porque se que este año no vamos a estar juntos)." }
];

/* ===================================================== */

const $ = s => document.querySelector(s);
const COLORES_LUZ = ["#ffd86b", "#ff6b81", "#9be7b0", "#fbf8f1", "#f2b8c6"];

// Papel y cinta distintos para cada regalo
const PAPELES = [
  ["repeating-linear-gradient(45deg,#7a1f2b 0 10px,#922b39 10px 20px)", "#d8b45a"],
  ["radial-gradient(circle,#fbf8f1 2px,transparent 2.5px) 0 0/14px 14px,#1f4d3a", "#d8b45a"],
  ["linear-gradient(#fbf8f1,#efe6d6)", "#7a1f2b"],
  ["repeating-linear-gradient(-45deg,#f2b8c6 0 8px,#f8d3dc 8px 16px)", "#7a1f2b"],
  ["linear-gradient(135deg,#d8b45a,#a9812f)", "#1f4d3a"],
  ["radial-gradient(circle,#d8b45a 1.5px,transparent 2px) 0 0/12px 12px,#5c1520", "#fbf8f1"]
];

/* ---------- Luces ---------- */
function crearLuces(contenedor, n) {
  for (let i = 0; i < n; i++) {
    const l = document.createElement("span");
    l.className = "luz";
    l.style.setProperty("--c", COLORES_LUZ[i % COLORES_LUZ.length]);
    l.style.setProperty("--d", (Math.random() * 1.8).toFixed(2) + "s");
    contenedor.appendChild(l);
  }
}
crearLuces($("#guirnalda"), Math.round(innerWidth / 45));

/* ---------- Nieve ---------- */
const lienzo = $("#nieve"), ctx = lienzo.getContext("2d");
let copos = [], intensidad = 90;
const ajustar = () => { lienzo.width = innerWidth; lienzo.height = innerHeight; };
addEventListener("resize", ajustar); ajustar();
const nuevoCopo = (y) => ({ x: Math.random() * lienzo.width, y: y ?? Math.random() * lienzo.height,
  r: Math.random() * 2.4 + .7, v: Math.random() * .6 + .3, o: Math.random() * .6 + .3, f: Math.random() * 6 });
function nevar() {
  while (copos.length < intensidad) copos.push(nuevoCopo(-5));
  if (copos.length > intensidad) copos.length = intensidad;
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  for (const c of copos) {
    c.y += c.v; c.f += .01; c.x += Math.sin(c.f) * .3;
    if (c.y > lienzo.height) Object.assign(c, nuevoCopo(-5));
    ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7);
    ctx.fillStyle = `rgba(255,255,255,${c.o})`; ctx.fill();
  }
  requestAnimationFrame(nevar);
}
copos = Array.from({ length: intensidad }, () => nuevoCopo());
nevar();

/* ---------- Imágenes con espacio de reemplazo ---------- */
// Si la foto aún no existe, el marco muestra el nombre del archivo que debes agregar
function ponerImagen(marco, ruta, alt) {
  marco.dataset.nombre = ruta;
  const img = new Image();
  img.alt = alt; img.loading = "lazy"; img.decoding = "async";
  img.onerror = () => { img.remove(); marco.classList.add("vacia"); };
  img.src = ruta;
  marco.appendChild(img);
}

/* ---------- Árbol de fotos ---------- */
const arbol = $("#arbol");
let k = 1, enFila = 1;
while (k <= FOTOS_ARBOL) {
  if (k > 1) { const luces = document.createElement("div"); luces.className = "fila-luces"; crearLuces(luces, enFila + 2); arbol.appendChild(luces); }
  const fila = document.createElement("div"); fila.className = "fila";
  for (let j = 0; j < enFila && k <= FOTOS_ARBOL; j++, k++) {
    const ruta = `fotos/arbol-${String(k).padStart(2, "0")}.jpeg`;
    const b = document.createElement("button");
    b.className = "foto";
    b.style.setProperty("--t", (j % 2 ? 92 : 112) + "px"); // tamaños alternados
    b.setAttribute("aria-label", "Ver foto " + k);
    ponerImagen(b, ruta, "Nuestra foto " + k);
    b.onclick = () => abrirVisor(b, ruta);
    // Cada foto cuelga de un hilo y se inclina hacia su lado del árbol
    const adorno = document.createElement("div");
    adorno.className = "adorno";
    adorno.style.setProperty("--g", ((j - (Math.min(enFila, FOTOS_ARBOL - k + j + 1) - 1) / 2) * 7) + "deg");
    adorno.style.setProperty("--d", (-Math.random() * 3).toFixed(2) + "s");
    adorno.appendChild(b);
    fila.appendChild(adorno);
  }
  arbol.appendChild(fila);
  enFila++;
}

function abrirVisor(marco, ruta) {
  const vacia = marco.classList.contains("vacia");
  $("#visorImg").hidden = vacia;
  if (!vacia) $("#visorImg").src = ruta;
  $("#visorTexto").textContent = vacia ? `Agrega aquí tu foto: ${ruta}` : "";
  $("#modalVisor").hidden = false;
}

/* ---------- Regalos ---------- */
const abiertos = new Set();
let finalVisto = false;
CARTAS.slice(0, 6).forEach((carta, i) => {
  const r = document.createElement("button");
  r.className = "regalo";
  r.style.setProperty("--papel", PAPELES[i][0]);
  r.style.setProperty("--cinta", PAPELES[i][1]);
  r.innerHTML = `<div class="caja"><div class="tapa"></div></div><span>🎁 ${carta.titulo}</span>`;
  r.onclick = () => {
    r.classList.add("abriendo");
    setTimeout(() => {
      $("#cartaTitulo").textContent = carta.titulo;
      const cuerpo = $("#cartaTexto"); cuerpo.innerHTML = "";
      carta.texto.split(/\n\s*\n/).forEach(t => { const p = document.createElement("p"); p.textContent = t.trim(); cuerpo.appendChild(p); });
      $("#modalCarta").hidden = false;
      r.classList.remove("abriendo"); r.classList.add("abierto");
      abiertos.add(i);
    }, 600);
  };
  $("#regalos").appendChild(r);
});

/* ---------- Recuerdos ---------- */
// Se reparten alternando: izquierda, derecha, izquierda...
RECUERDOS.forEach((rec, i) => {
  const t = document.createElement("button");
  t.className = "recuerdo";
  t.innerHTML = `<div class="marco"></div>${rec.fecha ? `<time>${rec.fecha}</time>` : ""}<h4></h4><p></p>`;
  t.querySelector("h4").textContent = rec.titulo;
  t.querySelector("p").textContent = rec.texto;
  ponerImagen(t.querySelector(".marco"), rec.foto, rec.titulo);
  t.onclick = () => t.classList.toggle("activa");
  $(i % 2 ? "#recuerdosDer" : "#recuerdosIzq").appendChild(t);
});

/* ---------- Música ---------- */
const audio = $("#audio"), btnPlay = $("#btnPlay"), estado = $("#estadoMusica");
audio.volume = .6;
function reproducir() {
  audio.play()
    .then(() => { btnPlay.textContent = "❚❚"; estado.textContent = "Nuestra canción"; })
    .catch(() => { estado.textContent = "Agrega musica/cancion.mp3"; });
}
btnPlay.onclick = () => audio.paused ? reproducir() : (audio.pause(), btnPlay.textContent = "▶");
$("#volumen").oninput = e => audio.volume = e.target.value;

/* ---------- Entrada ---------- */
$("#btnEntrar").onclick = () => {
  reproducir(); // la música empieza con el clic (permitido por los navegadores)
  $("#bienvenida").classList.add("salir");
  setTimeout(() => {
    $("#bienvenida").hidden = true;
    $("#principal").hidden = false;
    $("#reproductor").hidden = false;
  }, 900);
};

/* ---------- Mensaje final ---------- */
function mostrarFinal() { finalVisto = true; intensidad = 280; $("#modalFinal").hidden = false; }
$("#btnFinal").onclick = mostrarFinal;

/* ---------- Cerrar ventanas ---------- */
function cerrar(modal) {
  modal.hidden = true;
  if (modal.id === "modalFinal") intensidad = 90;
  // Al abrir los 6 regalos aparece el mensaje final
  if (modal.id === "modalCarta" && abiertos.size === Math.min(CARTAS.length, 6) && !finalVisto) setTimeout(mostrarFinal, 500);
}
document.querySelectorAll(".modal").forEach(m => {
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-cerrar]")) cerrar(m); });
});
addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".modal:not([hidden])").forEach(cerrar); });
