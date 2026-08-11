const form = document.querySelector('.settings-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const successMessage = document.getElementById('form-success');

const SUCCESS_TEXT =
  'Your settings look good. Nothing was sent to a server because this demo has no backend.';

const touched = {
  name: false,
  email: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Name is required.';
  }

  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters.';
  }

  return '';
}

function validateEmail(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'Email is required.';
  }

  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email address.';
  }

  return '';
}

function setFieldError(input, errorElement, message) {
  if (message) {
    errorElement.textContent = message;
    errorElement.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorElement.id);
    return;
  }

  errorElement.textContent = '';
  errorElement.hidden = true;
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
}

function updateField(input, errorElement, validator, shouldShowError) {
  const message = validator(input.value);

  if (shouldShowError) {
    setFieldError(input, errorElement, message);
  }

  return message === '';
}

function hideSuccessMessage() {
  successMessage.textContent = '';
  successMessage.hidden = true;
}

function showSuccessMessage() {
  successMessage.textContent = SUCCESS_TEXT;
  successMessage.hidden = false;
}

function handleFieldBlur(input, errorElement, validator, fieldName) {
  touched[fieldName] = true;
  updateField(input, errorElement, validator, true);
}

function handleFieldInput(input, errorElement, validator, fieldName) {
  hideSuccessMessage();

  if (touched[fieldName]) {
    updateField(input, errorElement, validator, true);
  }
}

nameInput.addEventListener('blur', () => {
  handleFieldBlur(nameInput, nameError, validateName, 'name');
});

emailInput.addEventListener('blur', () => {
  handleFieldBlur(emailInput, emailError, validateEmail, 'email');
});

nameInput.addEventListener('input', () => {
  handleFieldInput(nameInput, nameError, validateName, 'name');
});

emailInput.addEventListener('input', () => {
  handleFieldInput(emailInput, emailError, validateEmail, 'email');
});

form.addEventListener('change', hideSuccessMessage);

form.addEventListener('submit', (event) => {
  touched.name = true;
  touched.email = true;

  const isNameValid = updateField(nameInput, nameError, validateName, true);
  const isEmailValid = updateField(emailInput, emailError, validateEmail, true);

  if (!isNameValid || !isEmailValid) {
    event.preventDefault();

    if (!isNameValid) {
      nameInput.focus();
    } else {
      emailInput.focus();
    }

    return;
  }

  event.preventDefault();
  showSuccessMessage();
  successMessage.focus();
});
