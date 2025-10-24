function render(html) {
  document.getElementById('out').innerHTML = html;
}

const titleColors = ['black', 'red', 'green', 'blue', 'orange', 'purple'];
let titleColorIndex = 0;

function changePageTitle() {
  const titleEl = document.getElementById('page-title');
  const newTitle = prompt('Enter a new page title:', titleEl.textContent);
  if (newTitle && newTitle.trim() !== '') {
    titleEl.textContent = newTitle.trim();
  }
  titleEl.style.color = titleColors[titleColorIndex];
  titleColorIndex = (titleColorIndex + 1) % titleColors.length;
}

const colors = ['red', 'green', 'blue', 'orange', 'purple'];
let currentColorIndex = 0;

function cycleTextColor() {
  const outBox = document.getElementById('out');
  outBox.style.color = colors[currentColorIndex];
  currentColorIndex = (currentColorIndex + 1) % colors.length;
}

function randomBackgroundColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  const bg = `rgb(${r}, ${g}, ${b})`;
  const outBox = document.getElementById('out');
  outBox.style.backgroundColor = bg;
  render(`Background color changed to: ${bg}`);
}

function doubleNumber() {
  const input = prompt("Enter a number:");
  const num = Number(input);
  if (isNaN(num)) {
    render('That is not a valid number.');
  } else {
    render(`${num} doubled is <strong>${num * 2}</strong>.`);
  }
}

function clearOutput() {
  render('Output cleared.');
  const outBox = document.getElementById('out');
  outBox.style.color = '';
  outBox.style.backgroundColor = '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnTitle').addEventListener('click', changePageTitle);
  document.getElementById('btnText').addEventListener('click', cycleTextColor);
  document.getElementById('btnBG').addEventListener('click', randomBackgroundColor);
  document.getElementById('btnNumber').addEventListener('click', doubleNumber);
  document.getElementById('btnClear').addEventListener('click', clearOutput);
});