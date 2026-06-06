var typed = new Typed(".typing", {
    strings: ["Desarrollador Backend", "Desarrollador Frontend", "Soporte Tecnico"],
    typeSpeed: 100,
    BlackSpeed: 60,
    loop: true,
})

const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length,
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;

for (let i = 0; i < totalNavList; i++) {
    const a = navList[i].querySelector("a");
    a.addEventListener("click", function () {
        for (let i = 0; i < totalSection; i++) {
            allSection[i].classList.remove("back-section")
        }

        for (let j = 0; j < totalNavList; j++) {
            if (navList[j].querySelector("a").classList.contains("active")) {
                allSection[j].classList.add("back-section");
            }
            navList[j].querySelector("a").classList.remove("active")
        }
        this.classList.add("active")

        showSection(this);

        if (window.innerWidth < 1250) {
            menuSectionTogglerBtn();
        }
    })
}
function showSection(element) {
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active")
    }

    const target = element.getAttribute("href").split("#")[1];
    document.querySelector("#" + target).classList.add("active");
}

const navTogglerBtn = document.querySelector(".nav-toggler"),
    menu = document.querySelector(".menu");
navTogglerBtn.addEventListener("click", () => {
    menuSectionTogglerBtn();
})
function menuSectionTogglerBtn() {
    menu.classList.toggle("open");
    navTogglerBtn.classList.toggle("open");
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.toggle("open")
    }
}

document.addEventListener("DOMContentLoaded", function (event) {
    let circle = document.querySelectorAll('.circle');
    circle.forEach(function (progress) {
        let degree = 0;
        var targetDegree = parseInt(progress.getAttribute('data-degree'));
        let color = progress.getAttribute('data-color');
        let number = progress.querySelector('.number');
        let name = progress.querySelector('.name');

        var interval = setInterval(function () {
            degree += 1;
            if (degree > targetDegree) {
                clearInterval(interval);
                return
            }
            progress.style.background = `conic-gradient(${color} ${degree}%, #222 0%)`;
            number.innerHTML = degree + '<span>%</span>';
            number.style.color = color;
            name.style.color = color;
        }, 50)
    })
})

const contenedores = document.querySelectorAll('.portafolio-img');

contenedores.forEach((contenedor) => {
    let currentIndex = 0;
    const slides = contenedor.querySelectorAll('.slide');
    const botonAnterior = contenedor.querySelector('.btn-anterior');
    const botonSiguiente = contenedor.querySelector('.btn-siguiente');

    botonAnterior.addEventListener('click', () => {
        cambiarSlide(-1);
    });

    botonSiguiente.addEventListener('click', () => {
        cambiarSlide(1);
    });

    function mostrarSlide(index) {
        // Activamos la animación de oscurecimiento que creamos antes
        contenedor.classList.add('cambiando');

        const slideActivo = contenedor.querySelector('.slide.activo');
        if (slideActivo) {
            slideActivo.classList.remove('activo');
        }

        // Lógica de límites
        if (index >= slides.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slides.length - 1;
        } else {
            currentIndex = index;
        }

        // Activamos el nuevo slide
        if (slides[currentIndex]) {
            slides[currentIndex].classList.add('activo');
        }

        // Limpiamos la animación de oscurecimiento
        setTimeout(() => {
            contenedor.classList.remove('cambiando');
        }, 600);
    }

    function cambiarSlide(direccion) {
        mostrarSlide(currentIndex + direccion);
    }
});