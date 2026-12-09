document.getElementById('year').textContent = new Date().getFullYear();

// Efecto en el nombre
const texto = "Hola, soy Kevin Duvan Garzon Florez";
const elemento = document.getElementById("nombre-animado");
let i = 0;

function escribir() {
  if (i < texto.length) {
    elemento.innerHTML += texto.charAt(i);
    i++;
    setTimeout(escribir, 100); 
  }
}

function copiarCorreo() {

  const correo = "kevingarzon17414@gmail.com";

  navigator.clipboard.writeText(correo).then(() => {
    

    const boton = event.target.closest('button');
    const textoOriginal = boton.innerHTML;
    

    boton.innerHTML = '<i class="bi bi-check2"></i> ¡Copiado!';
    boton.classList.replace('btn-outline-light', 'btn-light'); 
    

    setTimeout(() => {
      boton.innerHTML = textoOriginal;
      boton.classList.replace('btn-light', 'btn-outline-light');
    }, 2000);
    
  })
}


escribir();
