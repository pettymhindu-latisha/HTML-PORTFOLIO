const menuIcon = document.querySelector('#menu-icon');
const navlinks = document.querySelector('#menu-icon');

menuIcon.onclick = () => {
    navlinks.classList.toggle('active')
}