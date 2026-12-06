// Ruta de la clase de prueba. El orden importa: es una secuencia real.
window.PASOS = [
  { id: "libro", titulo: "Guía de la clase", tema: "El libro de la unidad 14", hace: "Lee la clase página por página, con audio.", src: "libro.html", icono: "📖", como: ["Toca «Abrir el libro».", "Pasa las páginas con la flecha de abajo o deslizando el dedo.", "Donde haya audio, escúchalo y repite en voz alta."] },
  { id: "video", titulo: "Clase en video", tema: "El verbo ter en presente", hace: "Mira la explicación con el profe Diego (5 min).", src: "video", icono: "▶", como: ["Activa el sonido y mira la clase (5 minutos).", "Es lo mismo que leíste en la guía, explicado por el profe Diego.", "Cuando termines, toca «Siguiente»."] },
  { id: "ejercicios", titulo: "Ejercicios de fijación", tema: "Unidad 14 · Verbo ter", hace: "Escucha, completa y ordena frases. Gana estrellas.", src: "ejercicios.html", icono: "✏️", como: ["Activa el sonido.", "Elige un tema (empieza por «1 · Tenho · tem») y después un tipo de ejercicio: Escucha y completa, Elige la palabra, Escucha y ordena o Dictado (el más difícil).", "Cada acierto suma estrellas. Intenta llegar a 15 en el primer tema."] },
  { id: "vocabulario", titulo: "Vocabulario esencial", tema: "Familia, casa, comida y más", hace: "Aprende palabras con imagen y audio.", src: "vocabulario.html", icono: "🗂️", como: ["Activa el sonido.", "Elige un tema, por ejemplo «Família», y después un tipo de práctica: Escucha y elige, Mira y elige, ¿O o A? o Escribe.", "Haz 2 o 3 temas y sigue al próximo paso."] },
  { id: "expresiones", titulo: "Expresiones brasileñas", tema: "¡Que legal!", hace: "Reacciones que los brasileños usan todos los días.", src: "expresiones.html", icono: "💬", como: ["Toca cualquier frase para oírla, o dale al ▶ para escuchar el diálogo entero.", "Con 🗣️ el audio para y tú repites en voz alta.", "Pasa por las expresiones de arriba y termina en «✍️ Practicar»."] },
  { id: "biografia", titulo: "Biografía con audio", tema: "Gabriel García Márquez", hace: "Lee y escucha la historia de Gabo en portugués.", src: "biografia.html", icono: "🎧", como: ["Dale al ▶: el texto avanza junto con el audio.", "Toca cualquier frase para escucharla desde ahí. Las palabras subrayadas muestran su traducción.", "«ES» enciende los subtítulos en español y «1×» cambia la velocidad."] }
];
window.CHECKOUT = "https://pay.hotmart.com/F106839563M?off=vlf5rfue&checkoutMode=10&src=prueba";
window.WHATSAPP = "https://wa.me/5513988080943?text=" + encodeURIComponent("¡Hola! Hice la clase de prueba de Portugués Sin Trampa y tengo una duda:");
window.WHATSAPP_FIN = "https://wa.me/5513988080943?text=" + encodeURIComponent("¡Hola! Terminé la clase de prueba de Portugués Sin Trampa 🇧🇷");
window.track = function (e) { try { window.clarity && clarity("event", e); } catch (_) {} };
window.progreso = {
  leer() { try { return JSON.parse(localStorage.getItem("pst_prueba") || "[]"); } catch (e) { return []; } },
  marcar(id) { try { const s = new Set(this.leer()); s.add(id); localStorage.setItem("pst_prueba", JSON.stringify([...s])); } catch (e) {} }
};
