const btnElement = document.getElementById("hamburgerBtn");
const navElement = document.getElementById("primaryNav");    

btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open');
    navElement.classList.toggle('open');
});