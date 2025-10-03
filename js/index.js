document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("animacion-inicial");

  // tiempo visible antes de desaparecer
  setTimeout(() => {
    splash.classList.add("fade-out");

    // después de la animación redirige a home.html
    setTimeout(() => {
      window.location.href = "panel.html"; 
    }, 1000); // espera a que termine el fadeOut
  }, 3000); // splash visible 3 segundos
});
