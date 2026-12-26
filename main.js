const homej = document.getElementById("homej");
if (homej) {
    homej.addEventListener("mousemove", (e)=> {

        const rect = homej.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -20;
        const rotateY = ((x - centerX) / centerX) * 20;

        homej.style.transform = "perspective(1000px) rotateX(" 
            + rotateX + "deg) rotateY(" + rotateY + "deg)";
    });

    homej.addEventListener("mouseleave", ()=> {
        homej.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
}

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');

                let activeLink = document.querySelector(
                    'header nav a[href="#' + id + '"]'
                );

                if (activeLink) {
                    activeLink.classList.add('active');
                }
            });
        }
    });

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.services-container, .portfolio-box, .contact form',{ origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

const typed = new Typed('.multiple-text', {
    strings :['Software Engineer','Software Developer',"Full-stack Developer"],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
});

emailjs.init({
    publicKey: "Eb1ejDLWBEtDKKXMt",
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_75b0lxt",
        "template_5l4k9xm",
        this
    )
    .then(function() {
        alert("Your message has been sent successfully!");
        contactForm.reset();
    })
    .catch(function(error) {
        alert("Message not sent! Please try again.");
        console.log(error);
    });
});