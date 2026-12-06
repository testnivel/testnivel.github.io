// Ruta de la clase de prueba. El orden importa: es una secuencia real.
window.PASOS = [
  { id: "video", titulo: "Clase en video", tema: "El verbo ter en presente", hace: "Mira la clase con el profe Diego.", src: "video", icono: "▶" },
  { id: "libro", titulo: "Guía de la clase", tema: "El libro de la unidad 14", hace: "Repasa lo que viste, página por página, con audio.", src: "libro.html", icono: "📖" },
  { id: "ejercicios", titulo: "Ejercicios de fijación", tema: "Unidad 14 · Verbo ter", hace: "Escucha, completa y ordena frases. Gana estrellas.", src: "ejercicios.html", icono: "✏️" },
  { id: "vocabulario", titulo: "Vocabulario esencial", tema: "Familia, casa, comida y más", hace: "Aprende palabras con imagen y audio.", src: "vocabulario.html", icono: "🗂️" },
  { id: "expresiones", titulo: "Expresiones brasileñas", tema: "¡Que legal!", hace: "Reacciones que los brasileños usan todos los días.", src: "expresiones.html", icono: "💬" },
  { id: "biografia", titulo: "Biografía con audio", tema: "Gabriel García Márquez", hace: "Lee y escucha la historia de Gabo en portugués.", src: "biografia.html", icono: "🎧" }
];
window.CHECKOUT = "https://pay.hotmart.com/F106839563M?off=vlf5rfue&checkoutMode=10&src=prueba";
window.WHATSAPP = "https://wa.me/5513988080943?text=" + encodeURIComponent("¡Hola! Hice la clase de prueba de Portugués Sin Trampa y tengo una duda:");
window.progreso = {
  leer() { try { return JSON.parse(localStorage.getItem("pst_prueba") || "[]"); } catch (e) { return []; } },
  marcar(id) { try { const s = new Set(this.leer()); s.add(id); localStorage.setItem("pst_prueba", JSON.stringify([...s])); } catch (e) {} }
};
