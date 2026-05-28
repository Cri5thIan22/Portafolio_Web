const Styleswitcher = document.querySelector(".style-switch-toggler")
Styleswitcher.addEventListener("click", () => {
    document.querySelector(".style-switch").classList.toggle("open"); 
});

window.addEventListener("scroll", () => {
    if(document.querySelector(".style-switch").classList.contains("open"))
    {
        document.querySelector(".style-switch").classList.remove("open");
    }
});

const alternarColores = document.querySelectorAll(".alternate-style");
function setActiveStyle(color){
    alternarColores.forEach((style) => {
        if(color === style.getAttribute("title")){
            style.removeAttribute("disabled");
        }else{
            style.setAttribute("disabled","true")
        }
    });
};

const dayNight = document.querySelector(".day-nigth");

dayNight.addEventListener("click", () => {
    dayNight.querySelector("i").classList.toggle("fa-sun");
    dayNight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
});


window.addEventListener("load", () => {
    if(document.body.classList.contains("dark")){
        dayNight.querySelector("i").classList.add("fa-sun");
    }else{
        dayNight.querySelector("i").classList.add("fa-moon");
    }
})