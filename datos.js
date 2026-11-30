/* =====================================================================
   ✏️  ACÁ CAMBIÁS TODO TU CONTENIDO
   Es el único archivo que tenés que tocar para personalizar el regalo.
   ===================================================================== */

const CONFIG = {
  para: "Para kiara, Mi Amor",                 // 💌 el nombre de ella
  titulo: "Tu calendario de Navidad",
  subtitulo: "No es demasiado pero espero que te guste, de la misma manera que me gusto hacerlo.",
  año: 2026,                           // 📅 el año en que se usa (empieza el 1/12 de este año)
  firma: "Con amor, Santino",           // ✍️ aparece al final de cada tarjeta
  pie: "Hecho con todo mi amor para vos 🎄",
  cartel: "Por mas navidades juntos",               // 🎀 texto de la tira decorativa del medio
  textoBloqueado: "Todavía no, este día se abre el"  // 🔒 se completa con la fecha
};

/* ---------------------------------------------------------------------
   CÓMO COMPLETAR CADA DÍA
   Cada día puede tener (todo es opcional, borrá lo que no uses):
     titulo : título corto de la tarjeta
     texto  : el mensajito o cartita (podés usar saltos de línea con \n)
     imagen : "media/img/01.jpg"      → foto (JPG, ideal 1200 px de ancho, menos de 400 KB)
     audio  : "media/audio/06.mp3"    → audio MP3 (de 30 seg a 2 min, menos de 3 MB)
     video  : "media/video/10.mp4"    → video MP4 (de 15 a 45 seg, menos de 15 MB)

   🎧 Audios sugeridos: 3 en total (días 6, 14 y 21)
   🎬 Videos sugeridos: 2 en total (días 10 y 24)
   🖼️ Imágenes: una por día (si falta el archivo, se oculta sola)
   💌 Cartas largas: días 8, 17 y 25
   --------------------------------------------------------------------- */

const DIAS = {
  1:  { titulo: "Desde minuto cero que te vi me encantaste, pero como no tengo una imagen de la primera cita te muestro esta ", imagen: "media/img/01.jpg",
        texto: "Es increible como vamos perdiendo la cara de chicos, por lo menos yo, de vos siguen pensando que sos chiquitita como la farmaceutica. Espero que te gusten las otras 24 cosas que tengo para vos." },

  2:  { titulo: "Esta es la primer foto que me sacaste durmiendo  ", imagen: "media/img/02.jpg",
        texto: "Pensar que despues de esta se ve que te volviste adicta porque te la pasas sacando estas fotos (me hago el enojado y me encantan)" },

  3:  { titulo: "Amo la relacion amor odio que tenes con tu gata.", imagen: "media/img/03.jpg",
        texto: "Y me da tanta risa que te pongas celosa de ella sabiendo que ni a los talones te llega nadie, mucho menos un gato que lo unico que hace es comer y dormir en tu ropa negra" },

  4:  { titulo: "Nuestros futuros hijos (ponele)", imagen: "media/img/04.png",
        texto: "Aunque sabemos que ninguna IA va a hacerlos parecidos y tambien el hecho que voy a ser pelado :(" },

  5:  { titulo: "Un recuerdo", imagen: "media/img/05.jpeg",
        texto: "Cuando fuimos a puerto madero porque queria ver el mural de un diario de una pasion, que cursi, pero me acuerdo lo que costo que te sacaras una foto dandome un beso, porque no te gustan. Pero salio hermosa, porque sos muy hermosa." },

  6:  { titulo: "Escuchame un ratito", imagen: "media/img/06.jpg",
        audio: "media/audio/06.ogg",
        texto: "Te dejé un audio. Ponete auriculares 🎧" },

  7:  { titulo: "Cosas chiquitas", imagen: "media/img/07.jpg",
        texto: "Me encantan los domingos con vos, aunque no hagamos nada." },

  8:  { titulo: "Cartita número 1", imagen: "media/img/08.jpg",
        texto: "Querida Kiara:\n\n Voy a tratar de escribir una carta que no hable solamente de mi, aunque me cueste porque sabes que soy medio lelo. Me encantas de todas las maneras posibles y estoy demasiado orgulloso de vos. Estoy emocionado por el futuro que nos espera, tener una vida juntos y despues ver hacia atras y decirte: Ves que podiamos hacer todo, todo eso que vos pensabas que no podias, que todo te iba a salir mal y que desde el primer momento que te vi supe que eras capaz de hacer todo esto y todavia mas cosas. Sos una chica capaz de cualquier cosa, esa es una de las cosas que mas me gustan de vos.\n\n Mejor paro aca porque despues me quedo sin cosas para el resto de los dias.\n\n Con todo el amor que te mereces, Santi  " },

  9:  { titulo: "Ojala repetir esto", imagen: "media/img/09.jpg",
        texto: "Todavia no puedo entender como me dejaste que te ponga ese nombre jaja. si jugamos de nuevo te lo cambio :)" },

  10: { titulo: "Te acordas?", video: "media/video/10.mp4",
        texto: "Primer video que grabamos juntos, y primera historia juntos" },

  11: { titulo: "Lo que más me gusta hacer con vos", imagen: "media/img/11.jpg",
        texto: "Andar en moto juntos, como no tenemos fotos andando te muestro esta (es excusa para sacarnos)" },

  12: { titulo: "Como me encanta hacerte enojar", imagen: "media/img/12.jpg",
        texto: "Cada vez que veo esta foto me cago de risa. No se ve muy bien aca ya se." },

  13: { titulo: "Como se notaba que estabas incomoda con el gato", imagen: "media/img/13.webp",
        texto: "Me encanta esta foto, te ves muy tierna con un gatito encima, como te veras con un bebe?" },

  14: { titulo: "Un audio para vos", imagen: "media/img/14.ogg",
        audio: "media/audio/14.ogg",
        texto: "Dale play cuando estés tranquila." },

  15: { titulo: "Tres deseos", imagen: "media/img/15.jpg",
        texto: "Este año tengo muchas cosas pensadas para hacer con vos.\n\n Todas estas cosas me encantaria hacerlas con vos porque sos el centro de mi universo, y me gusta hacer todo con vos. \n\n 1) Me encantaria que puedas pasar todo el proximo año en la facu bien, al igual que este. \n\n 2) Me encantaria poder hacer una escapadita a algun lugar lindo nosotros dos para liberarnos de todo el estres y estar solo nosotros dos. \n\n 3) Me encantaria que puedas cumplir todas las metas que te propongas este, el siguiente y todos los años." },

  16: { titulo: "VAMOS Al CINEE", imagen: "media/img/16.jpeg",
        texto: "Despues de tanto tiempo que me preparaste por fin vamos a ver doom" },

  17: { titulo: "Cartita número 2", imagen: "media/img/17.jpg",
        texto: "Mi amor:\n\nEstoy profundamente enamorado de vos y de cada parte de lo que sos, me gustaria que sea una de muchas navidades que pasaremos jutos, ojala que dentro de poco las pasemos como una pareja viviendo juntos y quien dice capaz que casados. Se que es muy importante para vos hacer todas estas cosas y que aveces yo te tiro abajo y te pongo triste, pero no hay nada que me motive tanto a progresar en la vida que cumplir todas esas cosas juntos. Porque me encantas muchsisisimo.\n\nSiempre tuyo." },

  18: { titulo: "Promesa", imagen: "media/img/18.jpeg",
        texto: "Te prometo que voy a ser buen novio y te voy a acompañar en todo lo que me sea posible." },

  19: { titulo: "Amo que me acompañes siempre", imagen: "media/img/19.jpg",
        texto: "Sos la mejor novia y la mas segundera" },

  20: { titulo: "Cosas que aprendí con vos", imagen: "media/img/20.jpg",
        texto: "Aprendí a ser más paciente, a disfrutar más las pequeñas cosas como ver una peli o estar en silencio, a no enojarme por cualquier cosa, a ser mas sincero con lo que siento y lo mas importante aprendi a ser amado y a amar." },

  21: { titulo: "Último audio", imagen: "media/img/21.jpg",
        audio: "media/audio/21.ogg",
        texto: "Ya quiero que sea navidad." },

  22: { titulo: "Esta es lejor mi foto favorita", imagen: "media/img/22.jpg",
        texto: "A mi parecer capta mucho la esencia de cada uno y de como somos en la relacon" },

  23: { titulo: "Quiero una igualita", imagen: "media/img/23.jpg",
        texto: "Me acuerdo la primera vez que me mandaste imagenes tuyas de chiquita ya me imagine una hija igualita vos y con el mismo caracter" },

  24: { titulo: "Nochebuena", imagen: "media/img/24.jpg",
        texto: "Ojala que donde sea que la estes pasando, conmigo o con tu familia la estes pasando bien, solo te quiero decir que va a ser una de las muchisisisisimas navidades que vamos a tener juntos." },

  25: { titulo: "¡Feliz Navidad!", imagen: "media/img/25.jpg",
        texto: "Mi amor:\n\n Espero de todo corazon que esto que te hice te haya gustado, estoy seguro que desde el 30 que te pedi dos fotos ya lo suponias pero bueno. Te amo demasiado, no hay regalo ni ningun detalle que te haga que igualen a todos los que haces por mi cada dia, sos lo mejor que alguien como yo puede tener, te amo con todo mi corazon y la verdad que me gustaria llegar a viejos juntos.\n\n Sos increible, hermosa, preciosa, inteligente, resolutiva y todos los adjetivos buenos que alguien puede tener, estoy muy orgulloso de la persona que sos y gracias por ayudarme dia a dia para ser una persona mejor, estaria perdido sin vos.\n\nFeliz Navidad. Te amo." }
};
