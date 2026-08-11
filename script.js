const form = document.querySelector('.settings-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const formSuccess = document.getElementById('form-success');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
  const value = nameInput.value.trim();

  if (!value) {
    return 'Name is required.';
  }

  if (value.length < 2) {
    return 'Name must be at least 2 characters.';
  }

  return '';
}

function validateEmail() {
  const value = emailInput.value.trim();

  if (!value) {
    return 'Email is required.';
  }

  if (!emailPattern.test(value)) {
    return 'Please enter a valid email address.';
  }

  return '';
}

function showFieldError(input, errorElement, message) {
  input.classList.toggle('input-error', Boolean(message));
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  errorElement.textContent = message;
}

function validateField(input, errorElement, validator) {
  const message = validator();
  showFieldError(input, errorElement, message);
  return !message;
}

function hideSuccessMessage() {
  formSuccess.hidden = true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  hideSuccessMessage();

  const isNameValid = validateField(nameInput, nameError, validateName);
  const isEmailValid = validateField(emailInput, emailError, validateEmail);

  if (isNameValid && isEmailValid) {
    formSuccess.hidden = false;
  }
});

nameInput.addEventListener('input', hideSuccessMessage);
emailInput.addEventListener('input', hideSuccessMessage);

nameInput.addEventListener('blur', () => {
  validateField(nameInput, nameError, validateName);
});

emailInput.addEventListener('blur', () => {
  validateField(emailInput, emailError, validateEmail);
});
