// JavaScript - Funcionalidades interactivas

// Elementos del DOM
const confirmBtn = document.getElementById('confirmBtn');
const closeModal = document.getElementById('closeModal');
const confirmationModal = document.getElementById('confirmationModal');
const confirmationForm = document.getElementById('confirmationForm');
const successMessage = document.getElementById('successMessage');
const babyNameElement = document.getElementById('babyName');

// Nombres posibles para el bebé (para la funcionalidad de cambio)
const babyNames = ["Emma", "Sofía", "Valentina", "Isabella", "Camila"];
let currentNameIndex = 0;

// Fecha del evento (15 de diciembre de 2023)
const eventDate = new Date('Dec 15, 2026 15:00:00').getTime();

// Función para actualizar el contador
function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = eventDate - now;
    
    // Si el evento ya pasó
    if (timeLeft < 0) {
        document.getElementById('days').textContent = "00";
        document.getElementById('hours').textContent = "00";
        document.getElementById('minutes').textContent = "00";
        document.getElementById('seconds').textContent = "00";
        return;
    }
    
    // Calcular días, horas, minutos y segundos
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Actualizar los elementos del DOM
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Función para cambiar el nombre del bebé (efecto interactivo)
function changeBabyName() {
    currentNameIndex = (currentNameIndex + 1) % babyNames.length;
    babyNameElement.textContent = babyNames[currentNameIndex];
    
    // Cambiar color de fondo
    const colors = ["#4ecdc4", "#ff6b9d", "#ffd166", "#9d65c9", "#6a994e"];
    babyNameElement.style.backgroundColor = colors[currentNameIndex];
    
    // Añadir efecto de animación
    babyNameElement.style.transform = "scale(1.1)";
    setTimeout(() => {
        babyNameElement.style.transform = "scale(1)";
    }, 300);
}

// Función para crear elementos decorativos
function createDecorations() {
    const container = document.querySelector('.container');
    const decorations = ['🐣', '👶', '🎀', '🐻', '🎈', '🧸', '🌟', '💖'];
    
    for (let i = 0; i < 15; i++) {
        const decoration = document.createElement('div');
        decoration.className = 'decoration';
        decoration.textContent = decorations[Math.floor(Math.random() * decorations.length)];
        decoration.style.left = `${Math.random() * 100}%`;
        decoration.style.top = `${Math.random() * 100}%`;
        decoration.style.fontSize = `${Math.random() * 20 + 15}px`;
        decoration.style.opacity = `${Math.random() * 0.4 + 0.1}`;
        
        // Configurar animación personalizada
        const duration = Math.random() * 10 + 10;
        decoration.style.animationDuration = `${duration}s`;
        decoration.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(decoration);
    }
}

// Función para inicializar todos los elementos de la página
function initPage() {
    // Actualizar el contador cada segundo
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Crear decoraciones
    createDecorations();
    
    // Cambiar el nombre automáticamente cada 5 segundos
    setInterval(changeBabyName, 5000);
    
    // Configurar evento para cambiar el nombre al hacer clic
    babyNameElement.addEventListener('click', changeBabyName);
    
    // Configurar evento para el botón de confirmación
    confirmBtn.addEventListener('click', () => {
        confirmationModal.style.display = 'flex';
    });
    
    // Configurar evento para cerrar el modal
    closeModal.addEventListener('click', () => {
        confirmationModal.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    window.addEventListener('click', (event) => {
        if (event.target === confirmationModal) {
            confirmationModal.style.display = 'none';
        }
    });
    
    // Manejar el envío del formulario
    confirmationForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        // Aquí normalmente enviarías los datos a un servidor
        // Por ahora, solo mostraremos un mensaje de éxito
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const guests = document.getElementById('guests').value;
        
        console.log(`Confirmación recibida:
        Nombre: ${name}
        Email: ${email}
        Invitados: ${guests}`);
        
        confirmationForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Cerrar el modal después de 3 segundos
        setTimeout(() => {
            confirmationModal.style.display = 'none';
            successMessage.style.display = 'none';
            confirmationForm.style.display = 'block';
            confirmationForm.reset();
        }, 3000);
    });
    
    // Añadir un mensaje de bienvenida en consola
    console.log('¡Bienvenido a la invitación del Baby Shower!');
    console.log('Fecha del evento: 15 de Diciembre, 2023');
}

// Inicializar la página cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', initPage);