'use strict';

const form = document.querySelector('.login-form');
const book = {
    mail : '',
    pass : '',
};
form.addEventListener('submit', e => {
    e.preventDefault();
    const item = e.target;
    const mail = item.elements.email.value;
    const pwd = item.elements.password.value;
    if(String(pwd).includes(' ') || mail.includes(' ')) return;
    if(pwd === '' || mail === ''){
        window.alert('All form fields must be filled in');
    }
    book.mail = mail;
    book.pass = pwd;
    console.log(book);
    item.reset();
});