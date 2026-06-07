// Funcion para mostrar un error en un campo
function mostrarError(idGrupo, idError, mensaje) {
  var grupo = document.getElementById(idGrupo);
  var error = document.getElementById(idError);
  grupo.classList.add("campo-error");
  error.textContent = mensaje;
}

// Funcion para quitar el error de un campo
function quitarError(idGrupo, idError) {
  var grupo = document.getElementById(idGrupo);
  var error = document.getElementById(idError);
  grupo.classList.remove("campo-error");
  error.textContent = "";
}

// Cuando se envia el formulario
document.getElementById("formulario").addEventListener("submit", function(evento) {
  evento.preventDefault();

  var hayErrores = false;

  // Limpiar todos los errores antes de validar
  quitarError("grupo-nombre", "error-nombre");
  quitarError("grupo-email", "error-email");
  quitarError("grupo-edad", "error-edad");
  quitarError("grupo-fecha", "error-fecha");
  quitarError("grupo-entrada", "error-entrada");
  quitarError("grupo-condiciones", "error-condiciones");
  quitarError("grupo-comentarios", "error-comentarios");
  document.getElementById("mensaje-ok").style.display = "none";

  // Validar nombre
  var nombre = document.getElementById("nombre").value.trim();
  if (nombre === "") {
    mostrarError("grupo-nombre", "error-nombre", "El nombre es obligatorio.");
    hayErrores = true;
  } else if (nombre.length < 3) {
    mostrarError("grupo-nombre", "error-nombre", "El nombre debe tener al menos 3 letras.");
    hayErrores = true;
  }

  // Validar email
  var email = document.getElementById("email").value.trim();
  if (email === "") {
    mostrarError("grupo-email", "error-email", "El correo es obligatorio.");
    hayErrores = true;
  } else if (!email.includes("@") || !email.includes(".")) {
    mostrarError("grupo-email", "error-email", "El correo no tiene un formato valido.");
    hayErrores = true;
  }

  // Validar edad
  var edad = parseInt(document.getElementById("edad").value);
  if (isNaN(edad)) {
    mostrarError("grupo-edad", "error-edad", "La edad es obligatoria.");
    hayErrores = true;
  } else if (edad < 18) {
    mostrarError("grupo-edad", "error-edad", "Debes tener 18 años o mas para registrarte.");
    hayErrores = true;
  } else if (edad > 99) {
    mostrarError("grupo-edad", "error-edad", "La edad no puede ser mayor de 99.");
    hayErrores = true;
  }

  // Validar fecha
  var fecha = document.getElementById("fecha").value;
  if (fecha === "") {
    mostrarError("grupo-fecha", "error-fecha", "Debes seleccionar una fecha.");
    hayErrores = true;
  } else {
    // La fecha tiene que ser futura
    var hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    var fechaElegida = new Date(fecha);
    if (fechaElegida <= hoy) {
      mostrarError("grupo-fecha", "error-fecha", "La fecha debe ser posterior a hoy.");
      hayErrores = true;
    }
  }

  // Validar tipo de entrada
  var entrada = document.getElementById("entrada").value;
  if (entrada === "") {
    mostrarError("grupo-entrada", "error-entrada", "Debes elegir un tipo de entrada.");
    hayErrores = true;
  }

  // Validacion cruzada: entrada VIP requiere ser mayor de 21
  if (entrada === "vip" && !isNaN(edad) && edad < 21) {
    mostrarError("grupo-entrada", "error-entrada", "La entrada VIP es solo para mayores de 21 anos.");
    hayErrores = true;
  }

  // Validacion cruzada: entrada estudiante requiere ser menor de 30
  if (entrada === "estudiante" && !isNaN(edad) && edad >= 30) {
    mostrarError("grupo-entrada", "error-entrada", "La entrada de estudiante es para menores de 30 anos.");
    hayErrores = true;
  }

  // Validar condiciones
  var condiciones = document.getElementById("condiciones").checked;
  if (!condiciones) {
    mostrarError("grupo-condiciones", "error-condiciones", "Debes aceptar los terminos y condiciones.");
    hayErrores = true;
  }

  // Si no hay errores, mostrar mensaje de exito
  if (!hayErrores) {
    document.getElementById("mensaje-ok").style.display = "block";
    document.getElementById("formulario").reset();
  }
});
