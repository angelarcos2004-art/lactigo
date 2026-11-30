// Lactigo — registro e inicio de sesión simulados (localStorage)

function mostrarError(id, texto) {
  const el = document.getElementById(id);
  el.textContent = texto;
  el.style.display = 'block';
}

function ocultarError(id) {
  document.getElementById(id).style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  const tarjetaRegistro = document.getElementById('tarjeta-registro');
  const tarjetaLogin = document.getElementById('tarjeta-login');

  document.getElementById('link-ir-login').addEventListener('click', (e) => {
    e.preventDefault();
    tarjetaRegistro.style.display = 'none';
    tarjetaLogin.style.display = 'block';
  });
  document.getElementById('link-ir-registro').addEventListener('click', (e) => {
    e.preventDefault();
    tarjetaLogin.style.display = 'none';
    tarjetaRegistro.style.display = 'block';
  });

  document.getElementById('form-registro').addEventListener('submit', (e) => {
    e.preventDefault();
    ocultarError('error-registro');

    const nombre = document.getElementById('r-nombre').value.trim();
    const correo = document.getElementById('r-correo').value.trim().toLowerCase();
    const password = document.getElementById('r-password').value;
    const password2 = document.getElementById('r-password2').value;
    const terminos = document.getElementById('r-terminos').checked;

    if (!nombre || !correo || !password) {
      mostrarError('error-registro', 'Completa todos los campos.');
      return;
    }
    if (password !== password2) {
      mostrarError('error-registro', 'Las contraseñas no coinciden.');
      return;
    }
    if (!terminos) {
      mostrarError('error-registro', 'Debes aceptar los términos y la política de privacidad.');
      return;
    }

    const cuentas = obtenerCuentas();
    if (cuentas.some((c) => c.correo === correo)) {
      mostrarError('error-registro', 'Ya existe una cuenta con ese correo.');
      return;
    }

    cuentas.push({ nombre, correo, password });
    localStorage.setItem(CLAVE_CUENTAS, JSON.stringify(cuentas));
    localStorage.setItem(CLAVE_SESION, correo);
    window.location.href = 'index.html';
  });

  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    ocultarError('error-login');

    const correo = document.getElementById('l-correo').value.trim().toLowerCase();
    const password = document.getElementById('l-password').value;
    const cuenta = obtenerCuentas().find((c) => c.correo === correo && c.password === password);

    if (!cuenta) {
      mostrarError('error-login', 'Correo o contraseña incorrectos.');
      return;
    }

    localStorage.setItem(CLAVE_SESION, correo);
    window.location.href = 'index.html';
  });
});
