let value = 0;
const display = document.getElementById("value");

document.getElementById("minus").onclick = function() {
  value--;
  display.textContent = value;
};

document.getElementById("reset").onclick = function() {
  value = 0;
  display.textContent = value;
};

document.getElementById("plus").onclick = function() {
  value++;
  display.textContent = value;
};