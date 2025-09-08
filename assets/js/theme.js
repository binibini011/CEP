const htmlElemnet = document.querySelector('html');
const btnTheme = document.querySelector('#btnTheme');


btnTheme.addEventListener('click' , () => {
    htmlElemnet.classList.toggle('dark');
})