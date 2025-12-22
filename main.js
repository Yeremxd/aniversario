// =========================================================
// CÓDIGO main.js FINAL Y LIMPIO (Sin lógica de lyrics)
// =========================================================

// 1. Quitar la clase 'container' al cargar la página (Inicia la animación CSS)
onload = () => {
    document.body.classList.remove("container");
};

var audio = document.getElementById("miAudio");
var playButton = document.getElementById("playButton");


// 2. Lógica del Botón: Usa el clic para DESMUTEAR el audio
playButton.addEventListener('click', function() {
    
    // Si el audio se pausó por alguna razón, lo forzamos a reproducir.
    if (audio.paused) {
        audio.play(); 
    }
    
    // 📢 HABILITA EL SONIDO.
    audio.muted = false;
    
    // Oculta el botón después del clic
    this.style.display = 'none'; 
});


// 3. FUNCIÓN PARA OCULTAR EL TÍTULO FINAL
function ocultarTitulo() {
    var titulo = document.querySelector(".titulo");
    // Inicia la animación de desvanecimiento
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    
    // Oculta el elemento después de que la animación termina (3 segundos)
    setTimeout(function () {
        titulo.style.display = "none";
    }, 3000); 
}

// 4. Llama a la función de ocultar el título después de 306.000 milisegundos (la duración de la canción)
setTimeout(ocultarTitulo, 306000);