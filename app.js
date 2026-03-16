// let saldo = 0;
// let pin = "0256";
// let chances = 1;

// function menu() {
//   let decision = prompt(
//     "Ingresa 1 para saldo corriente\nIngresa 2 para depositar\nIngresa 3 para retirar\nIngresa 4 para terminar:",
//   );

//   function check_Balance() {
//     alert(`Tu saldo actual es ${saldo}`);
//   }

//   function deposit(amount) {
//     saldo += amount;
//   }

//   function withdraw(amount) {
//     saldo -= amount;
//   }

//   while (decision !== "4") {
//     if (decision === "1") {
//       check_Balance();
//     } else if (decision === "2") {
//       let amount = parseFloat(
//         prompt("Ingresa la cantidad que quieres depositar:"),
//       );
//       deposit(amount);
//     } else if (decision === "3") {
//       let amount = parseFloat(
//         prompt("Ingresa la cantidad que quieres retirar:"),
//       );
//       withdraw(amount);
//     }
//     decision = prompt(
//       "Ingresa 1 para saldo corriente\nIngresa 2 para depositar\nIngresa 3 para retirar\nIngresa 4 para terminar:",
//     );
//   }
// }

// let password = prompt("Enter Pin:");
// while (chances < 3) {
//   if (password !== pin) {
//     password = prompt("Incorrect Pin please try again:");
//     chances++;
//   } else {
//     menu();
//     break;
//   }
// }
let saldo = 0;
const pinCorrecto = "0256";
let intentos = 0;
let currentInput = "";
let appState = "ENTER_PIN";

const screenContent = document.getElementById("screen-content");
const inputDisplay = document.getElementById("input-display");

function updateScreen(title, message, display = "") {
  screenContent.querySelector("h2").innerText = title;
  screenContent.querySelector("p").innerText = message;
  inputDisplay.innerText = display;
}

function handleNumber(num) {
  if (appState === "LOCKED") {
    return;
  }

  if (appState === "MENU") {
    if (["1", "2", "3", "4"].includes(num)) {
      currentInput = num;
      inputDisplay.innerText = `Seleccionado: ${num}`;
    }
    return;
  }
  currentInput += num;

  if (appState === "ENTER_PIN") {
    inputDisplay.innerText = "*".repeat(mathmin(currentInput.length));
  } else {
    inputDisplay.innerText = `${currentInput}`;
  }
}

function handleClear() {
  currentInput = "";
  if (appState === "MENU") {
    inputDisplay.innerText = "SELECCIONE...";
  } else {
    inputDisplay.innerText = appState === "ENTER_PIN" ? "_" : "$0";
  }
}

function handleEnter() {
  if (currentInput === "" && appState !== "MENU") {
    return;
  }

  switch (appState) {
    case "ENTER_PIN":
      checkPin();
      break;
    case "MENU":
      processMenuChoice();
      break;
    case "DEPOSIT":
      executeDeposit();
      break;
    case "WITHDRAW":
      executeWithdraw();
      break;
  }
}

function checkPin() {
  if (currentInput === pinCorrecto) {
    goToMenu();
  } else {
    intentos++;

    if (intentos >= 3) {
      appState = "LOCKED";
      updateScreen("BLOQUEADO", "Demasiados intentos fallidos.", "STOP");
    } else {
      updateScreen(
        "PIN INCORRECTO",
        `Intento ${intentos} de 3. Reintente:`,
        "_",
      );
      currentInput = "";
    }
  }
}

function goToMenu() {
  appState = "MENU";
  currentInput = "";
  updateScreen(
    "MENU PRINCIPAL",
    "1: Saldo | 2: Depositar\n3: Retirar | 4: Salir",
    "Seleccione...",
  );
}

function processMenuChoice() {
  const choice = currentInput;

  if (choice === "1") {
    updateScreen("SALDO ACTUAL", "Su saldo actual es:", `$${saldo}`);
    currentInput = "";
    setTimeout(goToMenu, 5000);
  } else if (choice === "2") {
    appState = "DEPOSIT";
    currentInput = "";
    updateScreen("DEPOSITAR", "Ingrese cantidad y presione ENTER:", "$");
  } else if (choice === "3") {
    appState = "WITHDRAW";
    currentInput = "";
    updateScreen("RETIRAR", "Ingrese cantidad y presione ENTER", "$");
  } else if (choice === "4") {
    updateScreen("GRACIAS", "Cerrando sesion segura...", "Adios");
    setTimeout(() => location.reload(), 2000);
  }
}

function executeDeposit() {
  const amount = parseFloat(currentInput);
  if (amount > 0) {
    saldo = saldo + amount;
    updateScreen("EXITO", "Deposito Procesado Correctamente", `$${saldo}`);
    setTimeout(goToMenu, 3000);
  }
}

function executeWithdraw() {
  const amount = parseFloat(currentInput);
  if (amount > 0 && amount <= saldo) {
    saldo = saldo - amount;
    updateScreen("EXITO", "Retito completado. Tome su dinero.", `$${saldo}`);
  } else {
    updateScreen("ERROR", "Saldo insuficiente o cantidad invalida.", "!!!");
  }
  setTimeout(goToMenu, 3000);
}

document.querySelectorAll(".num-key").forEach((button) => {
  button.addEventListener("click", () => handleNumber(button.innerText));
});

document.querySelector(".enter").addEventListener("click", handleEnter);
document.querySelector(".clear").addEventListener("click", handleClear);
