// Seleccionamos el formulario y el div del mensaje de éxito
const form = document.getElementById('passenger-form');
const successMessage = document.getElementById('form-message');

// Agregamos un 'event listener' para cuando se envíe el formulario
form.addEventListener('submit', function(event) {
    // Prevenimos que la página se recargue
    event.preventDefault();

    // Mostramos el mensaje de éxito
    successMessage.classList.remove('hidden');

    // Reseteamos el formulario dejándolo en blanco
    form.reset();

    // Ocultamos el mensaje de éxito automáticamente después de 4 segundos
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 4000);
});