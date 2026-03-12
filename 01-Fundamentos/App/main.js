const unidadesValidas = ["c", "f", "k", "m", "cm", "km", "kg", "g", "lb"];

function miConversor(valor, origen, destino) {
  let unidadDe = origen.toLowerCase().trim();
  let unidadA = destino.toLowerCase().trim();
  let numero = parseFloat(valor);

  if (isNaN(numero)) {
    return "Error: El valor " + valor + " no es un numero valido. Por favor ingresa un numero.";
  }

  if (!unidadesValidas.includes(unidadDe) || !unidadesValidas.includes(unidadA)) {
    return "Error: Alguna unidad no es valida. Usa c, f, k, m, cm, km, kg, g o lb.";
  }

  let resultado;

  if (unidadDe === "c" && unidadA === "f") {
    resultado = (numero * 9/5) + 32;
  } else if (unidadDe === "c" && unidadA === "k") {
    resultado = numero + 273.15;
  } else if (unidadDe === "f" && unidadA === "c") {
    resultado = (numero - 32) * 5/9;
  } else if (unidadDe === "f" && unidadA === "k") {
    resultado = (numero - 32) * 5/9 + 273.15;
  } else if (unidadDe === "k" && unidadA === "c") {
    resultado = numero - 273.15;
  } else if (unidadDe === "k" && unidadA === "f") {
    resultado = (numero - 273.15) * 9/5 + 32;
  } 
  
  else if (unidadDe === "m" && unidadA === "cm") {
    resultado = numero * 100;
  } else if (unidadDe === "m" && unidadA === "km") {
    resultado = numero / 1000;
  } else if (unidadDe === "cm" && unidadA === "m") {
    resultado = numero / 100;
  } else if (unidadDe === "cm" && unidadA === "km") {
    resultado = numero / 100000;
  } else if (unidadDe === "km" && unidadA === "m") {
    resultado = numero * 1000;
  } else if (unidadDe === "km" && unidadA === "cm") {
    resultado = numero * 100000;
  }

  else if (unidadDe === "kg" && unidadA === "g") {
    resultado = numero * 1000;
  } else if (unidadDe === "kg" && unidadA === "lb") {
    resultado = numero * 2.20462;
  } else if (unidadDe === "g" && unidadA === "kg") {
    resultado = numero / 1000;
  } else if (unidadDe === "g" && unidadA === "lb") {
    resultado = numero / 453.592;
  } else if (unidadDe === "lb" && unidadA === "kg") {
    resultado = numero / 2.20462;
  } else if (unidadDe === "lb" && unidadA === "g") {
    resultado = numero * 453.592;
  }

  else if (unidadDe === unidadA) {
    resultado = numero;
  }

  else {
    return "Error: No se puede convertir " + unidadDe + " a " + unidadA + " por ser de tipos diferentes.";
  }

  return "Resultado: " + numero + " " + unidadDe + " son " + resultado.toFixed(2) + " " + unidadA;
}