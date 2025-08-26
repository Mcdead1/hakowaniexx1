// Prosty fejkowy timer
let time = 3600; // sekundy = 1 godzina
const timerEl = document.getElementById('timer');

setInterval(() => {
  time--;
  let h = String(Math.floor(time/3600)).padStart(2,'0');
  let m = String(Math.floor((time%3600)/60)).padStart(2,'0');
  let s = String(time%60).padStart(2,'0');
  timerEl.textContent = `Pozostały czas: ${h}:${m}:${s}`;
}, 1000);

function checkPayment() {
  alert('😅 Spokojnie! To był tylko żart, nic nie zostało zaszyfrowane.');
}

function decrypt() {
  alert('😂 Twój komputer jest bezpieczny. Wszystko to była tylko zabawa!');
}
