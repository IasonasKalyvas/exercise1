window.addEventListener("DOMContentLoaded", function () {

document.getElementById("btn").addEventListener("click", function () {

const input = document.getElementById("numberInput").value;
const n = parseInt(input);
const result = document.getElementById("result");

result.innerHTML = "";

if (isNaN(n) || n < 2) {
result.textContent = "Enter a number >= 2";
return;
}

function isPrime(num) {
for (let i = 2; i < num; i++) {
if (num % i === 0) {
return false;
}
}
return true;
}

for (let i = 2; i <= n; i++) {
if (isPrime(i)) {
const p = document.createElement("p");
p.textContent = i;
result.appendChild(p);
}
}

});

});