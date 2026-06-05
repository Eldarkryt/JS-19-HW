// document.querySelector('form').addEventListener('change', () => {
//   const color = document.querySelector('input[name="color"]:checked').value;
//   document.body.style.backgroundColor = color;
// });

// const inp = document.querySelector('#name-input');
// const span = document.querySelector('span');

// inp.addEventListener('input', () => {
//     span.textContent = inp.value
// });

const input = document.querySelector('#validation-input');

if (data-length <= 6) {
    input.style.border = "green";
} else {
    input.style.border = 'red';
}