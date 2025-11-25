 var typingText = new Typed("#text", {
    strings: ["Hafsa", "Designer", "Coder", "Developer"],
    loop: true,
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 1000,
});

var banner = document.querySelector('.banner');
var dayNight = document.querySelector('.dayNight');

dayNight.onclick = function () {
    banner.classList.toggle('night');
}
