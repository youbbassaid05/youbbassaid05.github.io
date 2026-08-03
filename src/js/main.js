// main.js
window.addEventListener('scroll', function() {
    var navbar = document.querySelector('#header');
    if (window.scrollY > 100) {
        navbar.classList.remove('transparent');
        navbar.classList.add('header-scrolled');
    } else {
        navbar.classList.remove('header-scrolled');
        navbar.classList.add('transparent');
    }
});

// Navbar links active state on scroll
let navbarlinks = document.querySelectorAll('#navbar .nav-link');
const navbarlinksActive = () => {
    let position = window.scrollY + 200;
    navbarlinks.forEach(navbarlink => {
        let section = document.querySelector(navbarlink.getAttribute('href'));
        if (section.offsetTop <= position && section.offsetTop + section.offsetHeight > position) {
            navbarlink.classList.add('active');
        } else {
            navbarlink.classList.remove('active');
        }
    });
}
window.addEventListener('load', navbarlinksActive);
window.addEventListener('scroll', navbarlinksActive);

// Mobile Navigation
if (document.querySelector('.mobile-nav-toggle')) {
    let mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    let nav = document.querySelector('#navbar');
    mobileNavToggle.onclick = function() {
        mobileNavToggle.classList.toggle('bi-list');
        mobileNavToggle.classList.toggle('bi-x');
        nav.classList.toggle('navbar-mobile');
    }
}

// Scrolls to an element with header offset
const scrollto = (el) => {
    let header = document.querySelector('#header');
    let offset = header.offsetHeight;

    if (!header.classList.contains('header-scrolled')) {
        offset -= 16;
    }

    let elementPos = document.querySelector(el).offsetTop;
    window.scrollTo({
        top: elementPos - offset,
        behavior: 'smooth'
    });
}

// Intro type effect
const typed = document.querySelector('.typed');
if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items').split(',');
    new Typed('.typed', {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
    });
}

document.addEventListener("DOMContentLoaded", function () {
    var backToTopButton = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 100) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
});
