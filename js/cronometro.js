let timerId;

function iniciarCronometro() {
  if (timerId) {
    clearInterval(timerId);
  }

  let segundos = 0;
  let minutos = 0;
  let horas = 0;
  let segundosTexto;
  let minutosTexto;
  let horasTexto;

  function actualizarCronometro() {
    segundos = segundos + 1;
    if (segundos > 59) {
      segundos = 0;
      minutos = minutos + 1;
    }
    if (minutos > 59) {
      minutos = 0;
      horas = horas + 1;
    }

    segundosTexto = segundos;
    minutosTexto = minutos;
    horasTexto = horas;

    //doble cero
    if (segundos < 10) {
      segundosTexto = "0" + segundos;
    }

    if (minutos < 10) {
      minutosTexto = "0" + minutos;
    }
    if (horas < 10) {
      horasTexto = "0" + horas;
    }
    //imprimir en pantalla
    document.querySelector("#seconds").textContent = segundosTexto;
    document.querySelector("#minutes").textContent = minutosTexto;
    document.querySelector("#horas").textContent = horasTexto;
  }

  timerId = setInterval(actualizarCronometro, 1000);
}

iniciarCronometro();
