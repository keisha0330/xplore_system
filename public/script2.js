// toggling effect in javascript
const toggle = document.getElementById('menu-toggle');
const navlinks = document.getElementById('nav-links');

toggle.addEventListener("click", () =>{
navlinks.classList.toggle("active");

});