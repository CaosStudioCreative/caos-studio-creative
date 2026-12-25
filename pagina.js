document.addEventListener('DOMContentLoaded', () => {
    const $ = (id) => document.getElementById(id);

    // 1. Año del pie de página
    $('year').textContent = new Date().getFullYear();

    // 2. Datos de contacto (se escriben en datos.js)
    const ponerEnlace = (id, texto, direccion) => {
        const enlace = document.createElement('a');
        enlace.href = direccion;
        enlace.textContent = texto;
        enlace.className = 'hover:text-white transition-colors';
        $(id).replaceChildren(enlace);
    };
    const correo = DATOS.correo.trim();
    const telefono = DATOS.telefono.trim();
    if (correo) ponerEnlace('dato-correo', correo, 'mailto:' + correo);
    if (telefono) ponerEnlace('dato-telefono', telefono, 'https://wa.me/' + telefono.replace(/\D/g, ''));
    else $('dato-telefono').closest('.items-start').remove();

    // 3. Menú móvil
    const botonMenu = $('mobile-menu-btn');
    const menu = $('mobile-menu');
    const mostrarMenu = (abierto) => {
        menu.classList.toggle('hidden', !abierto);
        botonMenu.setAttribute('aria-expanded', abierto);
        botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    };
    botonMenu.addEventListener('click', () => mostrarMenu(menu.classList.contains('hidden')));
    document.querySelectorAll('.mobile-link').forEach((enlace) => {
        enlace.addEventListener('click', () => mostrarMenu(false));
    });

    // 4. Aparición suave al bajar por la página
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('active');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));

    // 5. Formulario: prepara un correo con los datos escritos.
    //    Sin correo en datos.js no se envía nada, y la página lo avisa.
    const formulario = $('contact-form');
    const aviso = $('form-success');
    const botonEnviar = $('submit-btn');

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        const contenidoBoton = botonEnviar.innerHTML;
        botonEnviar.disabled = true;
        botonEnviar.innerHTML = '<span>Preparando...</span>';
        botonEnviar.classList.add('opacity-75', 'cursor-not-allowed');

        setTimeout(() => {
            if (correo) {
                const servicio = $('service');
                const asunto = 'Solicitud de presupuesto de ' + $('name').value;
                const texto = [
                    'Nombre: ' + $('name').value,
                    'Empresa: ' + $('company').value,
                    'Correo: ' + $('email').value,
                    'Servicio: ' + servicio.options[servicio.selectedIndex].text,
                    '',
                    $('message').value
                ].join('\r\n');
                location.href = 'mailto:' + correo +
                    '?subject=' + encodeURIComponent(asunto) +
                    '&body=' + encodeURIComponent(texto);
                $('success-title').textContent = '¡Ya casi está!';
                $('success-text').textContent = 'Hemos preparado el mensaje en tu programa de correo. Pulsa «Enviar» allí para que nos llegue. Si no se ha abierto, escríbenos a ' + correo + '.';
            } else {
                $('success-title').textContent = 'Formulario de prueba';
                $('success-text').textContent = 'El formulario funciona, pero este mensaje no se ha enviado: falta añadir el correo de Caos Studio Creative®.';
            }
            formulario.classList.add('hidden');
            aviso.classList.remove('hidden');
            botonEnviar.disabled = false;
            botonEnviar.innerHTML = contenidoBoton;
            botonEnviar.classList.remove('opacity-75', 'cursor-not-allowed');
        }, 900);
    });

    $('reset-form-btn').addEventListener('click', () => {
        formulario.reset();
        aviso.classList.add('hidden');
        formulario.classList.remove('hidden');
    });
});
