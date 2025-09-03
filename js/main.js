// const resp= prompt("por favor escriba un el nomde de un dia de la semana. Ej: Lunes").toLocaleLowerCase();
// const respSinAcentos = resp.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// const daysOfWeek=['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
// const daysOfWeekEnd=['sabado', 'domingo'];

// if (daysOfWeek.includes(respSinAcentos)) {
//     console.log('Tienes clases de funval')
// }else if (daysOfWeekEnd.includes(respSinAcentos)) {
//     if (respSinAcentos==='sabado') {
//         console.log('Tienes el dia libre')
//     }else{
//         console.log('Debes ir a la iglesia')
//     }
// }else{
//     alert('Error en la opcion selecionada')
// }

const main = () => {
  const option = validateOption();
  let result = 0;
  switch (option) {
    case 1:
      result = calculateSquare();
      break;
    case 2:
      result = calculateRectangle();
      break;
    case 3:
      result = calculateTriangle();
      break;
    default:
      break;
  }

  alert(`El resultado del area es:${result}`);
};

const validateOption = () => {
  let isValid = false;
  let option;
  while (!isValid) {
    const response = prompt(`=== CALCULADORA DE ÁREAS ===

    Escuga una d elas siguientes opciones:
      1) Calcular el área de un cuadrado.
      2) Calcular el área de un rectángulo.
      3) Calcular el área de un triángulo.

    NOTA: Ingresa el número de la opción deseada (1, 2 o 3) 
    `);
    option = parseInt(response);
    if (isNaN(option) || !(option >= 1 && option <= 3)) {
      alert("Opción inválida. Por favor ingresa 1, 2 o 3");
    } else {
      isValid = true;
    }
  }
  return option;
};

const validateNumber = (number, mesagge) => {
  let isValidate = false;
  if (!isNaN(number) && number >= 1) {
    isValidate = true;
  } else {
    alert(mesagge ?? "Por favor dijite un numero valido.");
  }
  return isValidate;
};

const calculateSquare = () => {
  let isValid = false;
  let number = 0;
  while (!isValid) {
    number = prompt("Dijita el valor de un lado para calcular el area");
    isValid = validateNumber(number);
  }
  return number * number;
};

const calculateRectangle = () => {
  let isValidBase = false;
  let isValidHeight = false;
  let base = 0;
  let height = 0;
  while (!isValidBase) {
    base = prompt("Dijita el valor de la base para calcular el area");
    isValidBase = validateNumber(base);
  }
  while (!isValidHeight) {
    height = prompt("Dijita el valor de la altura para calcular el area");
    isValidHeight = validateNumber(height);
  }
  return base * height;
};

const calculateTriangle = () => {
  let isValidBase = false;
  let isValidHeight = false;
  let base = 0;
  let height = 0;
  while (!isValidBase) {
    base = prompt("Dijita el valor de la base para calcular el area");
    isValidBase = validateNumber(base);
  }
  while (!isValidHeight) {
    height = prompt("Dijita el valor de la altura para calcular el area");
    isValidHeight = validateNumber(height);
  }
  return (base * height) / 2;
};

main();
