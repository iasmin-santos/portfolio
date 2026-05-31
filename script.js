// EVENTO HEADER
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// FIM HEADER

// SCROLL
document.querySelectorAll('header ul li a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const targetId = link.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// FIM SCROLL


// HOVER DO ÍCONE DO HEADER

const headerIcon = document.getElementById('icon');

headerIcon.addEventListener('mouseover', function () {
    this.style.color = 'rgb(26, 15, 71)';
});

headerIcon.addEventListener('mouseout', function () {
    this.style.color = 'black';
});


// LINKS DO HEADER

const headerLinks = document.querySelectorAll('header ul li a');

headerLinks.forEach(link => {
    link.addEventListener('mouseover', function () {
        this.style.color = 'rgb(26, 15, 71)';
        this.style.textDecoration = 'underline';
    });

    link.addEventListener('mouseout', function () {
        this.style.color = '';
        this.style.textDecoration = 'none';
    });
});


// BOTÃO OPEN TO WORK

const workButton = document.querySelector('.exp-text button');

if (workButton) {
    workButton.addEventListener('mouseover', function () {
        this.style.backgroundColor = 'white';
        this.style.color = 'rgb(26, 15, 71)';
    });

    workButton.addEventListener('mouseout', function () {
        this.style.backgroundColor = 'rgb(12, 0, 0)';
        this.style.color = 'white';
    });
}


// FOOTER ICONS

const footerLinks = document.querySelectorAll('footer .menu ul li a');

footerLinks.forEach(icon => {
    icon.addEventListener('mouseover', function () {
        this.style.color = '#ffefe7';
        this.style.transform = 'translateY(-5px)';
    });

    icon.addEventListener('mouseout', function () {
        this.style.color = '#fff';
        this.style.transform = 'translateY(0)';
    });
});


// EMAIL DESLIZANDO

const emailItem = document.querySelector('.email-item');
const emailText = document.querySelector('.email-text');

if (emailItem && emailText) {
    emailItem.addEventListener('mouseover', () => {
        emailText.style.maxWidth = '250px';
        emailText.style.opacity = '1';
    });

    emailItem.addEventListener('mouseout', () => {
        emailText.style.maxWidth = '0';
        emailText.style.opacity = '0';
    });
}


// LINKS DO HEADER SCROLL 

const navLinks = document.querySelectorAll('header ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        const target = this.textContent.toLowerCase();

        let sectionId = '';

        if (target === 'about') sectionId = '.about';
        if (target === 'work') sectionId = '.work';
        if (target === 'contact') sectionId = '.contact';

        if (sectionId) {
            e.preventDefault();
            document.querySelector(sectionId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

