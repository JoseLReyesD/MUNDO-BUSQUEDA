// --- 1. ESTRUCTURA DE DATOS (Configuración de Apps) ---
const APPS_DATA = [
    { name: 'Cuenta', iconColor: 'bg-blue-500', url: 'https://myaccount.google.com' },
    { name: 'Búsqueda', iconColor: 'bg-red-500', url: 'https://google.com' },
    { name: 'Mapas', iconColor: 'bg-green-500', url: 'https://maps.google.com' },
    { name: 'YouTube', iconColor: 'bg-red-600', url: 'https://youtube.com' },
    { name: 'Play', iconColor: 'bg-blue-400', url: 'https://play.google.com' },
    { name: 'Gmail', iconColor: 'bg-red-400', url: 'https://mail.google.com' },
    { name: 'Drive', iconColor: 'bg-yellow-500', url: 'https://drive.google.com' },
    { name: 'Calendario', iconColor: 'bg-blue-600', url: 'https://calendar.google.com' },
    { name: 'Traductor', iconColor: 'bg-blue-500', url: 'https://translate.google.com' }
];

// --- 2. SELECTORES ---
const waffleBtn = document.getElementById('waffleBtn');
const appsMenu = document.getElementById('appsMenu');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const voiceBtn = document.getElementById('voiceBtn');

// Selectores de Autenticación
const authModal = document.getElementById('authModal');
const openAuthBtn = document.getElementById('openAuth');
const closeAuthBtn = document.getElementById('closeAuth');
const authForm = document.getElementById('authForm');
const toggleAuthBtn = document.getElementById('toggleAuth');

// --- 3. LÓGICA DE REGISTRO / LOGIN ---
let isLogin = false;

if (openAuthBtn) {
    openAuthBtn.onclick = () => authModal.classList.remove('hidden');
}

if (closeAuthBtn) {
    closeAuthBtn.onclick = () => authModal.classList.add('hidden');
}

// Cambiar entre Registro e Inicio de Sesión
if (toggleAuthBtn) {
    toggleAuthBtn.onclick = () => {
        isLogin = !isLogin;
        const modalTitle = document.getElementById('modalTitle');
        const nameField = document.getElementById('nameField');
        const toggleText = document.getElementById('toggleText');

        if (isLogin) {
            modalTitle.innerText = "Iniciar sesión";
            nameField.classList.add('hidden');
            toggleText.innerText = "¿No tienes cuenta?";
            toggleAuthBtn.innerText = "Regístrate";
        } else {
            modalTitle.innerText = "Crear cuenta";
            nameField.classList.remove('hidden');
            toggleText.innerText = "¿Ya tienes cuenta?";
            toggleAuthBtn.innerText = "Inicia sesión";
        }
    };
}

// Envío del Formulario de Registro
if (authForm) {
    authForm.onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById('regEmail').value;
        const name = isLogin ? 'Usuario' : document.getElementById('regName').value;

        alert(`¡Bienvenido a Mundo Búsqueda, ${name}!`);
        authModal.classList.add('hidden');
        
        // Cambiar el botón por el nombre del usuario
        openAuthBtn.innerText = name.split(' ')[0];
        openAuthBtn.classList.replace('bg-blue-600', 'bg-green-600');
    };
}

// --- 4. FUNCIONALIDAD DEL MENÚ (RENDERIZADO) ---
function renderApps() {
    if (!appsMenu) return;
    appsMenu.innerHTML = APPS_DATA.map(app => `
        <a href="${app.url}" target="_blank" class="flex flex-col items-center p-2 hover:bg-blue-50 rounded-xl transition-colors group">
            <div class="w-8 h-8 ${app.iconColor} rounded-full mb-1 shadow-sm group-hover:scale-110 transition-transform"></div>
            <span class="text-[11px] text-gray-700">${app.name}</span>
        </a>
    `).join('');
}

// Abrir/Cerrar menú Waffle
waffleBtn.addEventListener('click', (e) => {
    appsMenu.classList.toggle('hidden');
    e.stopPropagation();
});

// Cerrar todo al hacer clic fuera (Modal o Menú)
document.addEventListener('click', (event) => {
    if (appsMenu) appsMenu.classList.add('hidden');
    if (event.target === authModal) authModal.classList.add('hidden');
});

// --- 5. FUNCIONALIDAD DE BÚSQUEDA ---
function executeSearch() {
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
}

searchBtn.addEventListener('click', executeSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executeSearch();
});

// --- 6. FUNCIONALIDAD DE VOZ ---
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Recognition) {
    const recognition = new Recognition();
    recognition.lang = 'es-ES';

    voiceBtn.addEventListener('click', () => {
        recognition.start();
        searchInput.placeholder = "Escuchando...";
    });

    recognition.onresult = (event) => {
        searchInput.value = event.results[0][0].transcript;
        executeSearch();
    };

    recognition.onend = () => {
        searchInput.placeholder = "Busca en Mundo Busqueda o escribe una URL";
    };
} else {
    voiceBtn.style.display = 'none';
}

// Inicializar Apps
renderApps();