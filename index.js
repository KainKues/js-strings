"use strict"
let today = new Date();
let hours = today.getHours();

if (hours < 6) {
    console.log('Сейчас ночь');
} else if (hours < 12) {
    console.log('Сейчас утро');
} else if (hours < 18) {
    console.log('Сейчас день');
} else {
    console.log('Сейчас вечер');
}

let str = " JavaScript — это круто! ";
console.log(str.trim().toUpperCase());

let vvod = prompt('Введите дату рождения (гггг-мм-дд)');
let birthDay = new Date(vvod);
let diff = Math.floor(((today-birthDay)/(1000*60*60*24*30*12)));
if ((diff > 0 ) && (diff < 100))
    alert(`Вам ${diff}`)
else (
    alert('Попробуйте еще раз')
)

let fullName = prompt('Введите ваше полное имя')
function shortName(x){
    let mass = x.split(' ');
    console.log(mass)
    let shortName = `${mass[0]} ${mass[1][0]}. ${mass[2][0]}.`
    alert(shortName)
}
shortName(fullName);


let strok = prompt('Введите строку')
function countWords(x){
    let array = strok.trim().split(' ');
    console.log(
        `В строке ${array.length} слов`
    )
}
countWords(strok)
