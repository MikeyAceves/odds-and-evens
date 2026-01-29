let odds = [];
let evens = [];
let bank = [];

function addToBank(number) {
  bank.push(number);
  render();
}
function isOddOrEven() {
  const n = bank.shift();
  if (n % 2 === 0) {
    evens.push(n);
  } else {
    odds.push(n);
  }
}
function sort() {
  isOddOrEven();
  render();
}
function sortAll() {
  while (bank.length) {
    isOddOrEven();
  }
  render();
}

function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
  <label>Add number to the bank
  <input name = "number" type = "number"/>
   </label>
   <button type = "submit" data-action= "add"> Add number </button>
   <button type = "submit" data-action="sort"> Sort One Number </button>
   <button type = "submit" data-action="sortAll"> Sort All </button>`;
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if (action === "add") {
      const data = new FormData($form);
      const number = data.get("number");
      if (number === null || number === "") {
        return;
      }
      addToBank(+number);
    } else if (action === "sort") {
      sort();
    } else if (action === "sortAll") {
      sortAll();
    }
  });
  return $form;
}
function NumberInBank(number) {
  const $temp = document.createElement("temp");
  $temp.textContent = number;
  return $temp;
}
function NumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `
  <h2>${label}</h2>
  <output></output>`;
  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);
  return $bank;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
      <h1>Odds and Evens</h1>
      <NumberForm></NumberForm>
      <NumberBank id="bank"></NumberBank>
      <NumberBank id="odds"></NumberBank>
      <NumberBank id="evens"></NumberBank>
    `;
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
}
render();
