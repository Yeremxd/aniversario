var audio = document.querySelector("audio");
// Mantenemos la referencia pero no la usaremos para texto
var lyrics = document.querySelector("#lyrics");

// Array de letras (lo dejamos para no romper la estructura, pero no se mostrará)
var lyricsData = []; 

function updateLyrics() {
  // Función vacía: ya no actualiza el contenido de #lyrics
}

// Opcional: puedes bajar la frecuencia o eliminar el intervalo
setInterval(updateLyrics, 1000); 

// GESTIÓN DEL TÍTULO FINAL (Esto sí se mantiene para que tu mensaje desaparezca al final)
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  if (titulo) {
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    setTimeout(function () {
      titulo.style.display = "none";
    }, 3000); 
  }
}

setTimeout(ocultarTitulo, 306000);