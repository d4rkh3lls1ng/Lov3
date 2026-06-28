const titleText = "Hola Oriana, amor de mi vida";
const text1Text = "Quería hacer algo único y especial en mis conocimientos.";
const text2Text = "Eres mi amor sempiterno y cada segundo a tu lado me enamora más y mas, y está bendición empezo desde hace:";

// Cambia tu fecha aquí (Año, Mes-1, Día)
const startDate = new Date(2025, 9, 18, 0, 0, 0).getTime(); 

function typeWriter(elementId, text, speed, callback) {
    let i = 0;
    const element = document.getElementById(elementId);
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

window.onload = () => {
    typeWriter("title", titleText, 100, () => {
        typeWriter("text1", text1Text, 60, () => {
            typeWriter("text2", text2Text, 60, () => {
                document.getElementById("counter").classList.add("visible");
                document.getElementById("final-heart").classList.add("visible");
                startCounter();
            });
        });
    });
};

function startCounter() {
    setInterval(() => {
        const now = new Date().getTime();
        const difference = now - startDate;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("counter").innerHTML = 
            days + " dias " + hours + " horas " + minutes + " minutos " + seconds + " segundos ...TE AMO";
    }, 1000);
}

function createPetal() {
    const container = document.getElementById('petals-container');
    if (!container) return;

    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    const startX = Math.random() * 90 + 30; 
    petal.style.setProperty('--start-x', startX + 'vw');
    
    const size = Math.random() * 12 + 12; 
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    
    // Opacidad aleatoria detallada (rango entre 0.25 y 0.85) para dar profundidad
    const randomOpacity = Math.random() * 0.6 + 0.25;
    petal.style.opacity = randomOpacity;
    
    const duration = Math.random() * 5 + 6; 
    petal.style.animationDuration = duration + 's';
    
    container.appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

setInterval(createPetal, 400);
