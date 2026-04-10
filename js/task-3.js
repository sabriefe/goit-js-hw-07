'use strict';

const result = document.querySelector('#name-output');
const inp = document.querySelector('#name-input')

inp.addEventListener('focus', () => {
    result.textContent = '';
    inp.addEventListener('input', e => {
        result.textContent = e.currentTarget.value;
    });
});
inp.addEventListener('blur', (e) => {
    e.currentTarget.value = '';
    result.textContent = 'Anonymous';
});
