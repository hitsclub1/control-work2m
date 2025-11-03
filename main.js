// Обработка события клика на кнопку
document.getElementById('contactButton').addEventListener('click', function() {
    alert("Спасибо за обращение!");
});

// Переменные
const name = "Александр Смирнов";
const age = 25;
let isStudent = true;

console.log(name); // Выведем имя в консоль
console.log(age); // Возраст
console.log(isStudent); // Статус студента

// Условие по возрасту
if (age < 18) {
    console.log("Доступ ограничен");
} else {
    console.log("Добро пожаловать!");
}

// Массив любимых языков программирования
const favoriteLanguages = ["JavaScript", "Python", "Go"];
for(let i = 0; i < favoriteLanguages.length; i++) {
    console.log(favoriteLanguages[i]);
}

// Функция суммы двух чисел
function sum(a, b) {
    return a + b;
}

// Проверяем работу функции
console.log(sum(5, 7)); // Должно вывести 12
