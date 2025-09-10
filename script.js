let fraseOculta = "";
let fraseMostrada = [];
let errores = 0;
const maxErrores = 6;

const fraseDiv = document.getElementById("frase");
const tecladoDiv = document.getElementById("teclado");
const fallosDiv = document.getElementById("fallos");
const mensajeDiv = document.getElementById("mensaje");
const canvas = document.getElementById("ahorcado");
const ctx = canvas.getContext("2d");

// Botones principales
document.getElementById("btnComenzar").addEventListener("click", iniciarJuego);
document.getElementById("btnProbar").addEventListener("click", adivinarFrase);
document.getElementById("reiniciar").addEventListener("click", reiniciarJuego);

// Iniciar juego con la frase escrita por el admin
function iniciarJuego() {
  fraseOculta = document.getElementById("fraseInput").value.toUpperCase();
  if (!fraseOculta) {
    alert("Por favor escribe una frase válida.");
    return;
  }
  document.getElementById("configuracion").style.display = "none";
  document.getElementById("juego").style.display = "block";
  
  errores = 0;
  fraseMostrada = fraseOculta.split("").map(letra => letra === " " ? " " : "_");
  fraseDiv.textContent = fraseMostrada.join(" ");
  generarTeclado();
  dibujarBase();
}

// Generar teclado
function generarTeclado() {
  const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  tecladoDiv.innerHTML = "";
  for (let letra of letras) {
    let btn = document.createElement("button");
    btn.textContent = letra;
    btn.onclick = () => elegirLetra(letra, btn);
    tecladoDiv.appendChild(btn);
  }
}

// Elegir letra
function elegirLetra(letra, boton) {
  boton.disabled = true;
  if (fraseOculta.includes(letra)) {
    fraseOculta.split("").forEach((char, index) => {
      if (char === letra) {
        fraseMostrada[index] = letra;
      }
    });
    fraseDiv.textContent = fraseMostrada.join(" ");
    
    if (!fraseMostrada.includes("_")) {
      mensajeDiv.textContent = "🎉 ¡Ganaron! Adivinaron la frase.";
      desactivarTeclado();
    }
  } else {
    errores++;
    fallosDiv.textContent = "Errores: " + errores;
    dibujarAhorcado(errores);
    if (errores >= maxErrores) {
      mensajeDiv.textContent = "😢 Perdieron. La frase era: " + fraseOculta;
      desactivarTeclado();
    }
  }
}

// Adivinar frase completa
function adivinarFrase() {
  const intento = document.getElementById("intentoFrase").value.toUpperCase();
  if (intento === fraseOculta) {
    fraseMostrada = fraseOculta.split("");
    fraseDiv.textContent = fraseMostrada.join(" ");
    mensajeDiv.textContent = "🎉 ¡Ganaron! Adivinaron la frase completa!";
    desactivarTeclado();
  } else {
    errores++;
    fallosDiv.textContent = "Errores: " + errores;
    dibujarAhorcado(errores);
    if (errores >= maxErrores) {
      mensajeDiv.textContent = "😢 Perdieron. La frase era: " + fraseOculta;
      desactivarTeclado();
    }
  }
}

// Reiniciar juego
function reiniciarJuego() {
  document.getElementById("configuracion").style.display = "block";
  document.getElementById("juego").style.display = "none";
  document.getElementById("fraseInput").value = "";
  mensajeDiv.textContent = "";
}

// Desactiva teclado
function desactivarTeclado() {
  document.querySelectorAll("#teclado button").forEach(b => b.disabled = true);
}

// --- Dibujo del ahorcado ---
function dibujarBase() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#333";
  
  // Base
  ctx.beginPath();
  ctx.moveTo(20, 230);
  ctx.lineTo(180, 230);
  ctx.moveTo(50, 230);
  ctx.lineTo(50, 30);
  ctx.lineTo(130, 30);
  ctx.lineTo(130, 60);
  ctx.stroke();
}

function dibujarAhorcado(error) {
  switch(error) {
    case 1: // cabeza
      ctx.beginPath();
      ctx.arc(130, 80, 20, 0, Math.PI*2);
      ctx.stroke();
      break;
    case 2: // cuerpo
      ctx.beginPath();
      ctx.moveTo(130, 100);
      ctx.lineTo(130, 160);
      ctx.stroke();
      break;
    case 3: // brazo izq
      ctx.beginPath();
      ctx.moveTo(130, 120);
      ctx.lineTo(100, 140);
      ctx.stroke();
      break;
    case 4: // brazo der
      ctx.beginPath();
      ctx.moveTo(130, 120);
      ctx.lineTo(160, 140);
      ctx.stroke();
      break;
    case 5: // pierna izq
      ctx.beginPath();
      ctx.moveTo(130, 160);
      ctx.lineTo(110, 200);
      ctx.stroke();
      break;
    case 6: // pierna der
      ctx.beginPath();
      ctx.moveTo(130, 160);
      ctx.lineTo(150, 200);
      ctx.stroke();
      break;
  }
}
