// Inicializar os ícones do Lucide
lucide.createIcons();

// ==========================================
// CONTADOR REAL CORRIGIDO (Funcional e Dinâmico)
// ==========================================
const startDate = new Date('2025-12-19T19:00:00');

function updateCounter() {
    const now = new Date();
    let diff = now - startDate;

    if (diff < 0) diff = 0;

    // Cálculo total de segundos, minutos, horas e dias totais
    let totalSecs = Math.floor(diff / 1000);
    let totalMins = Math.floor(totalSecs / 60);
    let totalHours = Math.floor(totalMins / 60);
    
    // Cálculo de Anos, Meses e Dias relativos ao calendário
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Unidades de tempo restantes do dia decorrente
    let hours = totalHours % 24;
    let minutes = totalMins % 60;
    let seconds = totalSecs % 60;

    // Injeta os dados nos elementos na tela de forma contínua
    document.getElementById('calc-years').innerText = years;
    document.getElementById('calc-months').innerText = months;
    document.getElementById('calc-days').innerText = days;
    document.getElementById('calc-hours').innerText = hours;
    document.getElementById('calc-minutes').innerText = minutes;
    document.getElementById('calc-seconds').innerText = seconds;
}

// Inicia imediatamente e atualiza a cada segundo cravado
setInterval(updateCounter, 1000);
updateCounter();


// ==========================================
// CONTROLE DO PLAYER DO YOUTUBE
// ==========================================
let player;
const playButton = document.getElementById('playButton');
const playIcon = document.getElementById('playIcon');
const musicStatus = document.getElementById('musicStatus');
const progressBar = document.getElementById('progressBar');
let progressInterval;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'njLLuEWCTAU',
        playerVars: {
            'autoplay': 1,
            'controls': 0,
            'loop': 1,
            'playlist': 'njLLuEWCTAU'
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    event.target.playVideo();
    
    // Fallback obrigatório dos navegadores: qualquer clique na tela liga o áudio se estiver mudo
    document.body.addEventListener('click', () => {
        if (player && typeof player.playVideo === 'function') {
            if (player.getPlayerState() !== 1) { 
                player.playVideo();
            }
        }
    }, { once: true });
}

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        musicStatus.innerText = "Tocando";
        musicStatus.className = "text-[10px] uppercase font-bold tracking-wider text-green-400 mb-0.5";
        playIcon.setAttribute('data-lucide', 'pause');
        
        progressInterval = setInterval(() => {
            if(player && player.getDuration) {
                let current = player.getCurrentTime();
                let total = player.getDuration();
                let pct = (current / total) * 100;
                progressBar.style.width = pct + '%';
            }
        }, 1000);
    } else {
        musicStatus.innerText = "Pausado";
        musicStatus.className = "text-[10px] uppercase font-bold tracking-wider text-amber-200/70 mb-0.5";
        playIcon.setAttribute('data-lucide', 'play');
        clearInterval(progressInterval);
    }
    lucide.createIcons();
}

playButton.addEventListener('click', (e) => {
    e.stopPropagation(); 
    if (player) {
        if (player.getPlayerState() === YT.PlayerState.PLAYING) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
    }
});


// ==========================================
// SEÇÃO EXPANSÍVEL: HISTÓRIA CÓSMICA
// ==========================================
const cosmicBtn = document.getElementById('toggle-cosmic-story');
const cosmicContent = document.getElementById('cosmic-story-content');
const cosmicChevron = document.getElementById('cosmic-chevron');

if (cosmicBtn && cosmicContent) {
    cosmicBtn.addEventListener('click', () => {
        const isHidden = cosmicContent.classList.contains('hidden');
        if (isHidden) {
            cosmicContent.classList.remove('hidden');
            if (cosmicChevron) cosmicChevron.style.transform = 'rotate(180deg)';
        } else {
            cosmicContent.classList.add('hidden');
            if (cosmicChevron) cosmicChevron.style.transform = 'rotate(0deg)';
        }
    });
}


// ==========================================
// EFEITO LIGHTBOX (Visualizar Imagens Grandes)
// ==========================================
const images = Array.from(document.querySelectorAll('.card-image-filter'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-lightbox');
const prevBtn = document.getElementById('prev-lightbox');
const nextBtn = document.getElementById('next-lightbox');
const counter = document.getElementById('lightbox-counter');

let currentIndex = 0;

if (lightbox && lightboxImg && images.length > 0) {
    // Abrir Lightbox
    function openLightbox(index) {
        currentIndex = index;
        updateLightboxImage();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden'; 
    }

    // Fechar Lightbox
    function closeLightbox() {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = ''; 
    }

    // Atualizar foto e contador interno
    function updateLightboxImage() {
        lightboxImg.src = images[currentIndex].src;
        if (counter) {
            counter.textContent = `${currentIndex + 1} / ${images.length}`;
        }
    }

    // Avançar Foto
    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxImage();
    }

    // Voltar Foto
    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    // Adiciona o evento de clique em todas as imagens com a classe
    images.forEach((img, index) => {
        img.addEventListener('click', () => openLightbox(index));
    });

    // Controles de cliques do modal
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });

    // Fechar se clicar fora da imagem (no fundo preto)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === lightboxImg.parentElement) {
            closeLightbox();
        }
    });

    // Navegação por teclado (Setas e Esc)
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('hidden')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        }
    });
}