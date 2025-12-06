var typed = new Typed('#element', {
    strings: [ 'Web Designer.', 'React JS Developer.', 'Front End Developer.' ],
    typeSpeed: 50,
  });

 
const menuBar = document.querySelector('.menu-bar');
const navLinks = document.querySelector('.navLinks');


menuBar.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
