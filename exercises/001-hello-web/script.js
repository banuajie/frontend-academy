let count = 0;
const btn = document.getElementById("btn");
const label = document.getElementById("count");

btn.addEventListener("click", () => {
  count += 1;
  label.textContent = `Klik: ${count}`;
});
