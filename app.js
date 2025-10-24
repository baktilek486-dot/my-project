
const currencySelect = document.querySelector('.currency');
currencySelect.addEventListener('change', () => {
  alert(`Currency changed to ${currencySelect.value}`);
});

let body = document.body;
let btn = document.getElementById("toggle")
let sky = document.getElementById("sky")

function updateView() {
    if(body.classList.contains('night')) {

        sky.textContent = "🌑"
    } else {

        sky.textContent = "🌞"
    }
}
btn.addEventListener('click', () => {
    body.classList.toggle('night');
    updateView();
});

updateView();



