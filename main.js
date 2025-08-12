let voptos_1 = prompt('Введите тип данных String');

let voptos_2 = Number(prompt('Введите тип данных Number'));

let voptos_3 = prompt('Введите тип данных Boolean (true/false)').toLowerCase() === 'true'; // Convert to boolean

let examination_1 = typeof voptos_1;
let examination_2 = typeof voptos_2;
let examination_3 = typeof voptos_3;

alert(
  `Введенный вами тип информации относится к ${examination_1}\n` +
  `Введенный вами тип информации относится к ${examination_2}\n` +
  `Введенный вами тип информации относится к ${examination_3}`
);