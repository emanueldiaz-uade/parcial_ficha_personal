function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

function initFormValidation() {
    const form = document.getElementById('contact-form');
    
    if (!form) return;
    
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const comentariosInput = document.getElementById('comentarios');
    
    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const errorComentarios = document.getElementById('error-comentarios');
    
    nombreInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            this.classList.remove('error');
            errorNombre.textContent = '';
        }
    });
    
    emailInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            this.classList.remove('error');
            errorEmail.textContent = '';
        }
    });
    
    comentariosInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            this.classList.remove('error');
            errorComentarios.textContent = '';
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        if (nombreInput.value.trim() === '') {
            nombreInput.classList.add('error');
            errorNombre.textContent = 'Por favor ingrese su nombre completo';
            isValid = false;
        } else {
            nombreInput.classList.remove('error');
            errorNombre.textContent = '';
        }
        
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailValue === '') {
            emailInput.classList.add('error');
            errorEmail.textContent = 'Por favor ingrese su email';
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            emailInput.classList.add('error');
            errorEmail.textContent = 'Por favor ingrese un email válido';
            isValid = false;
        } else {
            emailInput.classList.remove('error');
            errorEmail.textContent = '';
        }
        
        if (comentariosInput.value.trim() === '') {
            comentariosInput.classList.add('error');
            errorComentarios.textContent = 'Por favor ingrese un comentario';
            isValid = false;
        } else {
            comentariosInput.classList.remove('error');
            errorComentarios.textContent = '';
        }
        
        if (isValid) {
            alert('¡Mensaje enviado exitosamente!');
            form.reset();
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initFormValidation();
});