// ===================== Завдання 1 =====================
// Варіант 5 (табл. 1) -> рядки 1, 6, 7, 8, 9 з табл. 2

// для кожного поля - регулярний вираз за шаблоном з табл. 2
const rules = {
    // ТТТТТТ Т.Т. -> прізвище з великої літери, пробіл, два ініціали
    pib: /^[А-ЯІЇЄҐ][а-яіїєґ']+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,

    // ТТТТ -> 4 великі літери (наприклад ФІОТ)
    faculty: /^[А-ЯІЇЄҐ]{4}$/,

    // ЧЧ.ЧЧ.ЧЧЧЧ -> дата
    birth: /^\d{2}\.\d{2}\.\d{4}$/,

    // м. ЧЧЧЧЧЧ -> "м." і 6 цифр
    address: /^м\. \d{6}$/,

    // тттттт@ттттт.com
    email: /^[a-z0-9._]+@[a-z]+\.com$/
};

const labels = {
    pib: "ПІБ",
    faculty: "Факультет",
    birth: "Дата народж.",
    address: "Адреса",
    email: "e-mail"
};

const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // щоб сторінка не перезавантажувалась

    let allValid = true;
    let result = "";

    for (const id in rules) {
        const input = document.getElementById(id);
        const row = input.parentElement; // div.field
        const value = input.value.trim();

        if (rules[id].test(value)) {
            row.classList.remove("error");
            result += "<p><b>" + labels[id] + ":</b> " + value + "</p>";
        } else {
            row.classList.add("error"); // підсвічуємо рядок з помилкою
            allValid = false;
        }
    }

    // якщо все правильно - виводимо дані в окремому вікні
    if (allValid) {
        const win = window.open("", "result", "width=400,height=300");
        win.document.write("<title>Введені дані</title>");
        win.document.write("<h3>Введені дані</h3>" + result);
        win.document.close();
    }
});


// ===================== Завдання 2 =====================
// Варіант 10: клітинка №10.
// dblClick - зміна кольору клітинок у вибраному рядку,
// починаючи з обраної, через одну.

const table = document.getElementById("grid");
const palette = document.getElementById("palette");
const size = 6;
const myCell = 10;

// заповнюємо таблицю 6x6 числами від 1 до 36
let number = 1;
for (let i = 0; i < size; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < size; j++) {
        const td = document.createElement("td");
        td.textContent = number;
        tr.appendChild(td);
        number++;
    }
    table.appendChild(tr);
}

// знаходимо клітинку №10: рядок = (10-1)/6 = 1, стовпець = (10-1)%6 = 3
const row = Math.floor((myCell - 1) / size);
const col = (myCell - 1) % size;
const cell = table.rows[row].cells[col];

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

// наведення - випадковий колір
cell.addEventListener("mouseover", function () {
    cell.style.backgroundColor = randomColor();
});

// клік - колір з палітри
cell.addEventListener("click", function () {
    cell.style.backgroundColor = palette.value;
});

// подвійний клік - клітинки рядка від обраної через одну
cell.addEventListener("dblclick", function () {
    const cells = table.rows[row].cells;
    for (let j = col; j < size; j += 2) {
        cells[j].style.backgroundColor = palette.value;
    }
});
