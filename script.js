(function () {
  "use strict";

  var MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];

  // ---- Textos de portada ----
  document.getElementById("para").textContent = CONFIG.para;
  document.getElementById("titulo").textContent = CONFIG.titulo;
  document.getElementById("subtitulo").textContent = CONFIG.subtitulo;
  document.getElementById("pie").textContent = CONFIG.pie;

  // ---- Qué día se desbloquea hoy ----
  // Para probar sin esperar: agregá ?dia=12 al final del link (ej: index.html?dia=12)
  function diaDesbloqueado() {
    var param = new URLSearchParams(window.location.search).get("dia");
    if (param !== null && !isNaN(parseInt(param, 10))) {
      return Math.max(0, Math.min(25, parseInt(param, 10)));
    }
    var hoy = new Date();
    var inicio = new Date(CONFIG.anio, 11, 1); // 1 de diciembre
    if (hoy < inicio) return 0;               // antes de diciembre: todo bloqueado
    if (hoy.getFullYear() > CONFIG.anio) return 25; // después de ese año: todo abierto
    return Math.min(25, hoy.getDate());
  }

  var disponible = diaDesbloqueado();

  var estado = document.getElementById("estado");
  if (disponible === 0) {
    estado.textContent = "🔒 Empieza el 1 de diciembre";
  } else if (disponible >= 25) {
    estado.textContent = "🎁 Ya podés abrir todas las puertas";
  } else {
    estado.textContent = "✨ Hoy podés abrir hasta el día " + disponible;
  }

  // ---- Recordar qué días ya abrió (solo en su navegador) ----
  var vistos = {};
  try { vistos = JSON.parse(localStorage.getItem("cal-vistos") || "{}"); } catch (e) { vistos = {}; }
  function guardarVistos() {
    try { localStorage.setItem("cal-vistos", JSON.stringify(vistos)); } catch (e) { /* sin problema */ }
  }

  // ---- Armar las puertas ----
  // Forma de cada puerta según su tamaño en el mosaico (ver style.css)
  var FORMA = { 2:"alta", 11:"alta", 13:"alta", 21:"alta", 4:"ancha", 7:"ancha", 10:"ancha", 12:"ancha", 14:"ancha", 20:"ancha", 24:"ancha",
                8:"grande", 15:"grande", 22:"grande", 25:"final" };
  var COLORES = ["c-bordo", "c-verde", "c-crema"];
  var ADORNOS = ["❄", "★", "✦", "🔔", "🎁", "🌲"];

  var lista = document.getElementById("calendario");
  for (var n = 1; n <= 25; n++) {
    var li = document.createElement("li");
    li.className = "d" + n + " " + COLORES[(n + Math.floor(n / 4)) % 3] + (FORMA[n] ? " f-" + FORMA[n] : "");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "puerta";
    b.dataset.dia = n;

    var ad = document.createElement("span");
    ad.className = "adorno";
    ad.setAttribute("aria-hidden", "true");
    ad.textContent = ADORNOS[n % ADORNOS.length];
    var num = document.createElement("span");
    num.textContent = n;
    b.appendChild(ad);
    b.appendChild(num);

    if (n > disponible) {
      b.disabled = true;
      b.setAttribute("aria-label", "Día " + n + ", bloqueado");
      b.title = CONFIG.textoBloqueado + " " + n + " de diciembre";
    } else {
      if (n === disponible && disponible < 25) b.classList.add("hoy");
      if (vistos[n]) b.classList.add("abierta");
      b.setAttribute("aria-label", "Abrir el día " + n);
      b.addEventListener("click", function (ev) { abrir(parseInt(ev.currentTarget.dataset.dia, 10), ev.currentTarget); });
    }
    li.appendChild(b);
    lista.appendChild(li);
  }

  // Cartel decorativo en el medio del mosaico
  var cartel = document.createElement("li");
  cartel.className = "cartel";
  cartel.setAttribute("aria-hidden", "true");
  cartel.textContent = CONFIG.cartel || "Feliz Navidad";
  lista.appendChild(cartel);

  // ---- Tarjeta ----
  var velo = document.getElementById("velo");
  var tDia = document.getElementById("t-dia");
  var tTitulo = document.getElementById("t-titulo");
  var tImagen = document.getElementById("t-imagen");
  var tTexto = document.getElementById("t-texto");
  var tAudio = document.getElementById("t-audio");
  var tVideo = document.getElementById("t-video");
  var tFirma = document.getElementById("t-firma");
  var ultimoBoton = null;

  function abrir(n, boton) {
    var d = DIAS[n] || { titulo: "Día " + n, texto: "" };
    ultimoBoton = boton;

    tDia.textContent = n + " de diciembre";
    tTitulo.textContent = d.titulo || "";
    tTexto.textContent = d.texto || "";
    tTexto.hidden = !d.texto;
    tFirma.textContent = CONFIG.firma || "";

    if (d.imagen) {
      tImagen.hidden = false;
      tImagen.alt = d.titulo || "";
      tImagen.onerror = function () { tImagen.hidden = true; }; // si falta el archivo, se oculta
      tImagen.src = d.imagen;
    } else {
      tImagen.hidden = true;
      tImagen.removeAttribute("src");
    }

    if (d.audio) { tAudio.hidden = false; tAudio.src = d.audio; } else { tAudio.hidden = true; tAudio.removeAttribute("src"); }
    if (d.video) { tVideo.hidden = false; tVideo.src = d.video; } else { tVideo.hidden = true; tVideo.removeAttribute("src"); }

    velo.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("cerrar").focus();

    vistos[n] = true;
    guardarVistos();
    boton.classList.add("abierta");
    boton.classList.remove("hoy");
  }

  function cerrar() {
    // frena audio y video al cerrar
    tAudio.pause(); tVideo.pause();
    tAudio.removeAttribute("src"); tVideo.removeAttribute("src");
    tAudio.load(); tVideo.load();
    velo.hidden = true;
    document.body.style.overflow = "";
    if (ultimoBoton) ultimoBoton.focus();
  }

  document.getElementById("cerrar").addEventListener("click", cerrar);
  velo.addEventListener("click", function (e) { if (e.target === velo) cerrar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !velo.hidden) cerrar(); });

  // ---- Nieve suave (se apaga si la persona pidió menos movimiento) ----
  var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducir) {
    var nieve = document.getElementById("nieve");
    for (var i = 0; i < 26; i++) {
      var c = document.createElement("span");
      var t = 2 + Math.random() * 3;
      c.className = "copo";
      c.style.left = Math.random() * 100 + "%";
      c.style.width = c.style.height = t + "px";
      c.style.opacity = 0.3 + Math.random() * 0.5;
      c.style.animationDuration = 9 + Math.random() * 12 + "s";
      c.style.animationDelay = -Math.random() * 20 + "s";
      nieve.appendChild(c);
    }
  }
})();
