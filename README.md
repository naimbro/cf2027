# Nada. Nada. Todo. — la sala en vivo

Página que acompaña la charla de Naim Bro en Congreso Futuro 2027 (13 de enero de 2027).
El público escanea un QR, responde cuatro preguntas anónimas y cada respuesta aparece como un
punto en la pantalla del escenario. Después, esos mismos puntos son los agentes de una simulación
de umbrales.

| Dirección | Qué es |
|---|---|
| `naimbro.github.io/cf2027/` | Lo que abre el QR: las cuatro preguntas, para el teléfono |
| `naimbro.github.io/cf2027/pantalla.html` | La pantalla del escenario |

## Uso de la pantalla

- `→` avanza, `←` vuelve, `R` repite la etapa, `F` pantalla completa, `1`–`6` salta a una etapa.
- `D` cambia a puntos simulados (llegan de a poco) y `Shift+D` los carga de golpe. Es el respaldo
  si no hay señal; la pantalla lo avisa con la leyenda «PUNTOS SIMULADOS».
- `Shift+V` vacía la sala: oculta en esta pantalla todo lo recibido hasta ese momento, para
  partir de cero aunque alguien haya respondido antes. No borra nada, se recuerda aunque se
  recargue la página (en ese navegador) y `Shift+U` lo deshace.
- Etapas: entrada con QR, la sala, los umbrales, un evento, otro evento, el articulador.

## Salas

Las respuestas se guardan por sala. `?sala=prueba` en ambas direcciones separa los ensayos de
la sala que usa el QR, cuyo nombre está en `config.js` (`salaPorDefecto`). Para partir con la sala
vacía el día de la charla basta cambiar ese nombre.

## Datos

Firebase (proyecto `cf2027-sala`, Firestore en Santiago). No hay login ni se guarda ningún
identificador de la persona: solo cuatro números por respuesta. Las reglas (`firestore.rules`)
permiten crear una respuesta válida y leer; nadie puede modificar ni borrar. Para publicar las
reglas: `firebase deploy --only firestore:rules`.

## Simulación

Lo que se simula es una movilización por la IA: la cuarta pregunta plantea que la IA deja sin
trabajo a mucha gente y se convoca una manifestación, y los dos eventos son despidos masivos.

Primera versión. Cada persona se suma cuando la proporción de gente que percibe moviéndose
alcanza su umbral. En los eventos solo ve a sus vecinos del compás y necesita al menos dos
(contagio complejo), así que no pasa nada. Con el articulador todos ven la cifra de la sala
entera, amplificada, y parte la cascada. La amplificación se calibra sola con el mínimo que
produce la cascada: es una ilustración del mecanismo, no una predicción.
