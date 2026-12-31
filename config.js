// Configuración compartida por el teléfono (index.html) y la pantalla (pantalla.html).
// La clave de Firebase es pública por diseño: lo que protege los datos son las reglas
// de firestore.rules.
window.SALA = {
  proyecto: 'cf2027-sala',
  apiKey: 'AIzaSyA_1EJLTqgJaH2gPEFaK4_OSiysincpsf0',
  appId: '1:874754665872:web:e505a081a9456995455715',

  // Sala que usa el QR. Las pruebas van en otra sala: agregar ?sala=prueba a la dirección.
  // Para partir con la sala vacía el día de la charla, basta cambiar este nombre.
  salaPorDefecto: 'ensayo',

  // Dirección pública, la misma que codifica el QR (qr.svg).
  url: 'https://naimbro.github.io/cf2027/',
  urlCorta: 'naimbro.github.io/cf2027',

  // Preguntas de opción. El orden de `opciones` fija el valor que se guarda (0, 1, 2...).
  usoIA: ['Nunca', 'Rara vez', 'Algunas veces por semana', 'Todos los días'],
  umbral: [
    { corto: 'Voy primero', largo: 'Nadie: voy primero' },
    { corto: 'Algunos', largo: 'Algunos' },
    { corto: 'La mitad', largo: 'Como la mitad' },
    { corto: 'Casi todos', largo: 'Casi todos' },
    { corto: 'No me sumaría', largo: 'No me sumaría' }
  ]
};

// Lee ?sala=... y la limpia. Solo letras minúsculas, números y guiones.
window.SALA.salaActual = function () {
  var s = new URLSearchParams(location.search).get('sala') || '';
  s = s.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  return s || window.SALA.salaPorDefecto;
};

window.SALA.rutaRespuestas = function (sala) {
  return 'https://firestore.googleapis.com/v1/projects/' + window.SALA.proyecto +
    '/databases/(default)/documents/salas/' + sala + '/respuestas';
};
