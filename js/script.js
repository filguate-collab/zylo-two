// upper right drop-down menu
let buttonEl = document.getElementById("selected-button");
let list = document.getElementById("list");
let bigButton = document.getElementById("button-sel");
let newCall = document.getElementById("new-call");
let controlBtns = document.getElementById("control-btns");
let numRandom = generarNumeroUSA();
let intervalCall = null;
let intervalCallArriving = null;
let minutosCall = 0;
let segundosCall = 0;

//retrieve my username and recorded option
document.addEventListener("DOMContentLoaded", () => {
  let savedName = localStorage.getItem("savedUsername");
  document.getElementById("agent-name").textContent = savedName || "";
});
//////////////////////////////////////////////////

bigButton.addEventListener("click", (e) => {
  list.classList.toggle("list-visible");
});

// update upper right button

let listElements = document.querySelectorAll("#list li a");

listElements.forEach((element) => {
  element.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    const selected = element.textContent.trim();

    // actualizamos el texto del botón superior
    buttonEl.textContent = selected;

    // cerramos la lista desplegable
    list.classList.remove("list-visible");

    //limpia colores anteriores
    bigButton.classList.remove("orange", "green", "red");

    //change color of selection and start new call
    switch (selected) {
      case "Default":
        bigButton.classList.add("orange");

        break;

      case "Available":
        bigButton.classList.add("green");
        iniciarCronometro();
        callArriving();

        break;

      case "After Call Work":
        bigButton.classList.add("orange");
        iniciarCronometro();
        stopCallArriving();
        break;
      case "Break":
      case "Lunch":
      case "Special Project":
      case "On Call":
        bigButton.classList.add("red");

        iniciarCronometro();
        stopCallArriving();
        break;
      case "Log Out":
        window.location.href = "index.html";
        break;
    }
  });
});

//start call

function callArriving() {
  let randomSeconds = Math.floor(Math.random() * 10) * 1000;

  // Generar nuevo número para la llamada que entra
  numRandom = generarNumeroUSA();
  document.getElementById("number").textContent = numRandom;

  // Guardamos el timeout
  intervalCallArriving = setTimeout(() => {
    newCall.classList.add("display-flex");
    document.getElementById("ring-tone").play();
    document.getElementById("ring-tone2").play();
  }, randomSeconds);
}

function stopCallArriving() {
  // Cancela el timeout si existe
  if (intervalCallArriving) {
    clearTimeout(intervalCallArriving);
    intervalCallArriving = null;
  }
  // También oculta la ventana de llamada si estaba visible
  newCall.classList.remove("display-flex");
}
// answer call

let answer = document.getElementById("answer-btn");
answer.addEventListener("click", () => {
  iniciarCronometroCall();
  capturarHoraAnswer();
  answer.classList.add("remove");
  controlBtns.classList.add("display-flex");
  let savedOption = localStorage.getItem("savedRecordOption");
  if (savedOption == "true") {
    startMockRecording();
  }
  bigButton.classList.add("red");
  buttonEl.textContent = "On Call";
});

// efecto activo controlers from the call

let controlers = document.querySelectorAll(".controler");

controlers.forEach((e) => {
  e.addEventListener("click", () => {
    e.classList.toggle("controlerSelected");
  });
});

// finish the call

let hangUp = document.getElementById("hangup-btn");
let timerNewCall = document.getElementById("int-timer");

hangUp.addEventListener("click", () => {
  capturarDuracionCall(minutosCall, segundosCall);
  newCall.classList.remove("display-flex");
  controlBtns.classList.remove("display-flex");
  answer.classList.remove("remove");
  const tbody = document.querySelector(".table tbody");
  const nuevaFila = document.createElement("tr");

  nuevaFila.innerHTML = `
  <td>Care_English_101</td>
  <td>Incoming</td>
  <td>${horaAnswer}</td> 
  <td>${duracionCall}</td> 
  <td>${numRandom}</td>
  <td><button class="call-back-btn">Call Back</button></td>
`;

  tbody.prepend(nuevaFila);
  stopMockRecording();
  bigButton.classList.remove("red");
  buttonEl.textContent = "Available";
  callArriving();
  // agrega al inicio
});

// cronometro de la llamada

function iniciarCronometroCall() {
  clearInterval(intervalCall);

  // Reiniciar valores de las variables globales
  minutosCall = 0;
  segundosCall = 0;

  document.getElementById("seconds-call").textContent = "00";
  document.getElementById("minutes-call").textContent = "00";

  function actualizarCronometroCall() {
    segundosCall++;

    if (segundosCall > 59) {
      segundosCall = 0;
      minutosCall++;
    }

    document.getElementById("seconds-call").textContent = segundosCall
      .toString()
      .padStart(2, "0");
    document.getElementById("minutes-call").textContent = minutosCall
      .toString()
      .padStart(2, "0");
  }

  intervalCall = setInterval(actualizarCronometroCall, 1000);
}

//generar numero  de telefono random

function generarNumeroUSA() {
  // Area code: 3 dígitos, del 200 al 999 (para que no empiece con 0 o 1)
  const areaCode = Math.floor(Math.random() * 800) + 200;

  // Exchange code: 3 dígitos, del 200 al 999
  const bloque1 = Math.floor(Math.random() * 800) + 200;

  // Últimos 4 dígitos
  const bloque2 = Math.floor(Math.random() * 10000);
  const bloque2Texto = bloque2.toString().padStart(4, "0"); // asegura 4 dígitos

  return `+1-${areaCode}-${bloque1}-${bloque2Texto}`;
}

// captuarar tiempo y hora

let horaAnswer = ""; // variable global para Start Time
let duracionCall = ""; // variable global para Duration

// Función para capturar la hora cuando se aprieta Answer
function capturarHoraAnswer() {
  const ahora = new Date();
  let horas = ahora.getHours();
  let minutos = ahora.getMinutes();
  let ampm = horas >= 12 ? "PM" : "AM";
  horas = horas % 12;
  if (horas === 0) horas = 12;
  minutos = minutos < 10 ? "0" + minutos : minutos;

  horaAnswer = `${horas}:${minutos} ${ampm}`;
  console.log("Hora de Answer:", horaAnswer);
  return horaAnswer;
}

// Función para capturar la duración de la llamada cuando se presiona Hang Up
function capturarDuracionCall(minutos, segundos) {
  let minutosTexto = minutos < 10 ? "0" + minutos : minutos;
  let segundosTexto = segundos < 10 ? "0" + segundos : segundos;

  duracionCall = `${minutosTexto}:${segundosTexto}`;
  console.log("Duración de la llamada:", duracionCall);
  return duracionCall;
}
