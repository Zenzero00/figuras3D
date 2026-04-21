/* rotacion.js */
document.addEventListener("DOMContentLoaded", () => {
  const cube = document.getElementById("cube");
  const pyramid = document.getElementById("pyramid");
  
  // Valores iniciales de rotación
  let rx = -25;
  let ry = 45;

  function updateRotation() {
    const transformStyle = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    cube.style.transform = transformStyle;
    pyramid.style.transform = transformStyle;
  }
  
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };
  
  // Eventos de ratón
  document.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  });
  
  document.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };
      
      rx -= deltaMove.y * 0.6;
      ry += deltaMove.x * 0.6;
      
      // Limita la vista superior/inferior para no invertir la cámara
      rx = Math.max(-180, Math.min(180, rx));
      
      updateRotation();
      previousMousePosition = { x: e.clientX, y: e.clientY };
    }
  });
  
  document.addEventListener('mouseup', () => {
    isDragging = false;
  });
  
  // Eventos táctiles para móviles
  document.addEventListener('touchstart', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, {passive: false});

  document.addEventListener('touchmove', (e) => {
    if (isDragging) {
      e.preventDefault(); // Evita scroll
      const deltaMove = {
        x: e.touches[0].clientX - previousMousePosition.x,
        y: e.touches[0].clientY - previousMousePosition.y
      };
      
      rx -= deltaMove.y * 0.6;
      ry += deltaMove.x * 0.6;
      
      rx = Math.max(-180, Math.min(180, rx));
      
      updateRotation();
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  }, {passive: false});

  document.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Dibujar posición inicial
  updateRotation();
});
