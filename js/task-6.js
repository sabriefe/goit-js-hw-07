'use strict';

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const finput = document.querySelector('#controls input');
const create = document.querySelector('[data-create]');
const destroy = document.querySelector('[data-destroy]');
const box = document.querySelector('#boxes');

create.addEventListener('click', () => {
    if(finput.value < 1 || finput.value > 100) return;
    for(let i=0; i < Number(finput.value); i++){
        let item = document.createElement('div');
        let size = 30 + i*10;
        item.style.width = size + 'px';
        item.style.height = size + 'px';
        item.style.backgroundColor = getRandomHexColor();
        box.append(item);
    }
});
destroy.addEventListener('click', () => {
    box.innerHTML = '';
});