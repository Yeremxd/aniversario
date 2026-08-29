// =========================================================
// main.js actualizado: intenta reproducir la canción en silencio al cargar
// y permite activar (desmutear) con el botón. También hace un fundido
// de volumen al activar.
// =========================================================

var audio = document.getElementById("miAudio");
var playButton = document.getElementById("playButton");

// Intentamos arrancar la música en muted (muchos navegadores permiten autoplay solo si está muted)
window.addEventListener('load', function(){
    // quita la clase container para iniciar animaciones CSS
    document.body.classList.remove("container");

    if (audio){
        audio.muted = true;
        audio.loop = true;
        audio.volume = 0;
        // intenta reproducir; si el navegador lo impide, la promesa fallará y lo ignoramos
        audio.play().catch(function(e){
            // no hacemos nada; el usuario podrá activar manualmente
            console.log('Autoplay en silencio impedido o no necesario:', e);
        });
    }
});

// Botón para activar la música (desmutear + fundido)
if (playButton){
    playButton.addEventListener('click', function() {
        if (!audio) return;

        // reproducir si está pausado
        if (audio.paused) {
            audio.play().catch(function(e){ console.log('Error al reproducir:', e); });
        }

        // hacemos un fundido de volumen desde 0 a 1 en 2 segundos
        audio.muted = false;
        var duration = 2000; // ms
        var steps = 40;
        var stepTime = duration / steps;
        var curStep = 0;
        audio.volume = 0;

        var fade = setInterval(function(){
            curStep++;
            audio.volume = Math.min(1, curStep / steps);
            if (curStep >= steps){
                clearInterval(fade);
            }
        }, stepTime);

        // actualizamos accesibilidad y ocultamos el botón
        this.setAttribute('aria-pressed','true');
        this.style.display = 'none';
    });
}

// Función para ocultar el título después de la duración estimada
function ocultarTitulo() {
    var titulo = document.querySelector(".titulo");
    if (!titulo) return;
    titulo.style.animation = "fadeOut 3s ease-in-out forwards";
    setTimeout(function () {
        titulo.style.display = "none";
    }, 3000);
}

// Si la canción dura ~306s, se puede cambiar según el fichero real
setTimeout(ocultarTitulo, 306000);
