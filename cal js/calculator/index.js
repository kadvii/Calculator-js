const tempDisplay = document.querySelector("#temp");
const resultDisplay = document.querySelector("#result");
const historyParent = document.querySelector("ul");
const historyList = [];
const operations = ["+", "-", "/", "*"];
let tempInput = "0";

const calcResults = (saveToHistory) => {
  const lastInput = tempInput[tempInput.length - 1];

  if (operations.includes(lastInput)) {
    return;
  }

  //  add to the history list
  if (saveToHistory) {
    historyList.push(tempInput);
    console.log(historyList);

    historyParent.innerHTML = "";
    historyList.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = ` <div class="p-5 pb-0 text-white/50 text-right text-3xl">
    ${item}
                    </div>`;

      historyParent.appendChild(li);
    });
  }

  try {
    const expression = tempInput
      .replace(/x/g, "*")
      .replace(/√/g, "Math.sqrt")
      .replace(/\^/g, "**");

    resultDisplay.textContent = eval(expression);
  } catch {
    resultDisplay.textContent = "Error";
  }
};

// Rerender function
const _reRender = () => {
  tempDisplay.textContent = tempInput;
  calcResults();
};

// Rerender by default
_reRender();

const handleButtonPress = (input) => {
  const isOperationPressed = operations.includes(input);
  const isEmptyOutput = resultDisplay.innerHTML === "0";
  const displayText = tempDisplay.innerText;

  if (input === "^2") {
    tempInput = `(${tempInput})^2`;
    _reRender();
    return;
  }

  if (input === "^3") {
    tempInput = `(${tempInput})^3`;
    _reRender();
    return;
  }

  if (input === "√") {
    tempInput = `√(${tempInput})`;
    _reRender();
    return;
  }

  if (input === "(" || input === ")") {
    tempInput += input;
    _reRender();
    return;
  }

  if (displayText === "0") {
    tempInput = input;
    _reRender();
    return;
  }

  if (isOperationPressed && !isEmptyOutput) {
    tempInput = resultDisplay.innerText + input;
    _reRender();
    return;
  }

  tempInput = displayText + input;
  _reRender();
};

const scrollable = document.querySelector("#scrollable");

function scrollToBottom() {
  scrollable.scrollTop = scrollable.scrollHeight;
}

scrollToBottom();

const observer = new MutationObserver(scrollToBottom);
observer.observe(scrollable, { childList: true, subtree: true });

function clearEntry() {
  if (tempInput.length > 1) {
    tempInput = tempInput.slice(0, -1);
  } else {
    tempInput = "0";
  }
  _reRender();
}

function clearEverything() {
  tempInput = "0";
  resultDisplay.textContent = "0";
  _reRender();
}

function calcResultsManual() {
  calcResults(true);
}
