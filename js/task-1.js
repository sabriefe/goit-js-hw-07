'use strict';

const list = document.querySelectorAll('#categories h2');
const sublist = document.querySelectorAll('.item ul');

console.log(`Number of Categories: ${list.length}`)
const arr = Array.from(list).map(item => item.textContent);
const subarr = Array.from(sublist).map(number => number.children.length);
for(let i=0; i<arr.length; i++){
    console.log(`Category: ${arr[i]}`);
    console.log(`Elements: ${subarr[i]}`);
}