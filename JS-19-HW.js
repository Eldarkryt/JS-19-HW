document.querySelector('form').addEventListener('change', () => {
  const color = document.querySelector('input[name="color"]:checked').value;
  document.body.style.backgroundColor = color;
});

const inp = document.querySelector('#name-input');
const span = document.querySelector('#name-output');

inp.addEventListener('input', () => {
  span.textContent = inp.value.trim() || 'незнайомець';
});
const input = document.querySelector('#validation-input');

input.addEventListener('blur', () => {
  if (input.value.length === Number(input.dataset.length)) {
    input.classList.add('valid');
    input.classList.remove('invalid');
  } else {
    input.classList.add('invalid');
    input.classList.remove('valid');
  }
});

const input1 = document.querySelector('#font-size-control');
const text = document.querySelector('#text');
input1.addEventListener('input', e => {
  const value = input1.value;
  text.style.fontSize = value + 'px';
});
