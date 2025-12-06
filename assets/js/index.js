    const form = document.getElementById('formReserva');
    form.addEventListener('submit', function(e){
        e.preventDefault();
        const modal = new bootstrap.Modal(document.getElementById('reservaModal'));
        modal.show();
        form.reset();
    });
    