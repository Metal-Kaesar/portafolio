document.getElementById('year').textContent = new Date().getFullYear();

// Manejo simple del formulario de contacto (sin backend)
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const result = document.getElementById('contactResult');
  if(!name || !email || !message){
    result.textContent = 'Por favor completa todos los campos.';
    result.className = 'text-danger';
    return;
  }
  result.textContent = 'Gracias, ' + name + '. Tu mensaje fue recibido (simulado).';
  result.className = 'text-success';
  this.reset();
});
