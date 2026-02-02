let currentExpression = "";
const expressionDiv = document.getElementById("expression");
const resultDiv = document.getElementById("result");
const historyList = document.getElementById("history-list");
const historyPanel = document.getElementById("history-panel");

// Ajouter un caractère
function append(char) {
  currentExpression += char;
  expressionDiv.innerText = currentExpression;
}

// Effacer tout
function clearAll() {
  currentExpression = "";
  expressionDiv.innerText = "";
  resultDiv.innerText = "0";
}

// Supprimer le dernier caractère
function backspace() {
  currentExpression = currentExpression.slice(0, -1);
  expressionDiv.innerText = currentExpression;
}

// Calculer le résultat
function calculate() {
  try {
    // Remplacer 'x' par '*' pour le calcul JS
    let formattedExpression = currentExpression.replace(/x/g, "*");
    let res = eval(formattedExpression);

    resultDiv.innerText = res;
    saveToHistory(currentExpression, res);
    currentExpression = res.toString();
  } catch (e) {
    resultDiv.innerText = "Erreur";
  }
}

// Gestion de l'historique avec LocalStorage
function saveToHistory(expr, res) {
  let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

  // Ajouter au début de la liste
  history.unshift({ expr, res });

  // Garder seulement les 3 derniers
  if (history.length > 3) history.pop();

  localStorage.setItem("calcHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  historyList.innerHTML = history
    .map(
      (item) => `
        <li>
            <div style="color: #aaa; font-size: 0.8rem;">${item.expr}</div>
            <div style="font-weight: bold;">${item.res}</div>
        </li>
    `,
    )
    .join("");
}

function toggleHistory() {
  historyPanel.classList.toggle("hidden");
  if (!historyPanel.classList.contains("hidden")) renderHistory();
}

// Event listener pour l'icône horloge
document.getElementById("history-btn").addEventListener("click", toggleHistory);

// Écouteur pour les touches du clavier
window.addEventListener("keydown", function (event) {
  const key = event.key;

  // Chiffres de 0 à 9
  if (/[0-9]/.test(key)) {
    append(key);
  }

  // Opérateurs
  else if (key === "+" || key === "-" || key === "*" || key === "/") {
    // On remplace le slash par le symbole de division visuel si besoin
    const displayOp = key === "/" ? "÷" : key === "*" ? "x" : key;
    append(displayOp);
  }

  // Calculer (Touche Entrée ou =)
  else if (key === "Enter" || key === "=") {
    event.preventDefault(); // Empêche le comportement par défaut de la touche
    calculate();
  }

  // Effacer (Touche C ou Escape)
  else if (key.toLowerCase() === "c" || key === "Escape") {
    clearAll();
  }

  // Supprimer (Touche Backspace)
  else if (key === "Backspace") {
    backspace();
  }

  // Virgule ou Point
  else if (key === "." || key === ",") {
    append(".");
  }
});
