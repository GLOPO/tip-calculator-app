let bill = 0;
let tip = 0
document.getElementById("amount").addEventListener("input", (e) => {
  bill = parseFloat(e.target.value) || 0;
  return bill;
})

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    tip = parseFloat(btn.innerText.replace('%', '')) || 0;
    console.log(tip);
    tipAmount()
  })
})

let numberOfPersons = 0;
document.getElementById("number").addEventListener("input", (e) => {
  numberOfPersons = parseFloat(e.target.value) || 0;
  totalAmount(tipAmount())
})

const tipAmount = () => {
  let tipValue = (tip / 100) * bill; 
  document.getElementById("tipAmount").innerText = tipValue.toFixed(2);
  return tipValue;
}
// tipAmount();

const totalAmount = (tip) => {
  // let total = (bill + tipAmount) / numberOfPersons;
  let total = (bill + tip) / numberOfPersons;
  document.getElementById("total").innerText = total.toFixed(2);
}

let reset = document.getElementById("reset");
reset.addEventListener("click", function () {
  location.reload();
})