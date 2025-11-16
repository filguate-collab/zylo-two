let record = document.getElementById("record");
let alert2 = document.getElementById("custom-alert");
record.addEventListener("change", () => {
  if (record.checked) {
    alert2.classList.add("display");
  } else {
  }
});
//close pop up
let accept = document.getElementById("alert-ok");
accept.addEventListener("click", () => {
  alert2.classList.remove("display");
});

// validation

let loginButton = document.getElementById("login-button");
let alert = document.getElementById("alert-text");
let choseRecord;
let username;
let password;

loginButton.addEventListener("click", () => {
  password = document.getElementById("password").value.trim();
  username = document.getElementById("username").value.trim();
  choseRecord = record.checked;

  if (password == "" || username == "") {
    alert2.classList.add("display");
    alert2.innerHTML = `
      <div class="custom-alert-content">
        <p>Please fill in all fields</p>
      </div>
    `;

    // Oculta automáticamente después de 1.5 segundos
    setTimeout(() => {
      alert2.classList.remove("display");
    }, 1500);
  } else if (password !== "welcome123") {
    alert2.classList.add("display");
    alert2.innerHTML = `
      <div class="custom-alert-content">
        <p>Please enter the correct password</p>
      </div>
    `;

    setTimeout(() => {
      alert2.classList.remove("display");
    }, 1500);
  } else {
    localStorage.setItem("savedUsername", username);
    localStorage.setItem("savedRecordOption", choseRecord);
    window.location.href = "zylo.html";
  }
});

/*

  if (password == "" || username == "") {
    alert2.classList.add("display");
    alert2.innerHTML = `
      <div class="custom-alert-content">
        <p>Please fill in all fields</p>
      </div>
    `;

    // Oculta automáticamente después de 1.5 segundos
    setTimeout(() => {
      alert2.classList.remove("display");
    }, 1500);
  } else if (password !== "welcome123") {
    alert2.classList.add("display");
    alert2.innerHTML = `
      <div class="custom-alert-content">
        <p>Please enter the correct password</p>
      </div>
    `;

    setTimeout(() => {
      alert2.classList.remove("display");
    }, 1500);
  } else {
    window.location.href = "zylo.html";
  }
}); */
