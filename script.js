const usuarios = [
  { username: 'admin', password: '12345', nombre: 'Administrador' },
  { username: 'agenteX', password: 'claveX2025', nombre: 'Agente X' },
  { username: 'jefa_blade', password: 'bladeSecure', nombre: 'Jefa Blade' },
  // Agrega más usuarios aquí 👇
];

function login() {
  const userInput = document.getElementById('user').value;
  const passInput = document.getElementById('pass').value;

  const usuario = usuarios.find(u => u.username === userInput && u.password === passInput);

  if (usuario) {
    document.getElementById('loginPanel').style.display = 'none';
    document.getElementById('sidebar').style.display = 'block';
    document.getElementById('mainContent').style.display = 'block';

    // Mostrar nombre del usuario arriba a la izquierda
    document.getElementById('nombre-usuario').textContent = `👤 ${usuario.nombre}`;
  } else {
    alert('Credenciales incorrectas 🚨');
  }
}

 function showSection(id) {
      const sections = document.querySelectorAll('.section');
      sections.forEach(section => section.classList.remove('active'));
      document.getElementById(id).classList.add('active');
    }
