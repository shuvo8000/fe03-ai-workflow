const assert = require('node:assert/strict');
const { test } = require('node:test');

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

test('empty name', () => {
  assert.equal(validateName(''), 'Name is required.');
});

test('one-character name', () => {
  assert.equal(validateName('A'), 'Name must be at least 2 characters.');
});

test('name containing only spaces', () => {
  assert.equal(validateName('   '), 'Name is required.');
});

test('empty email', () => {
  assert.equal(validateEmail(''), 'Email is required.');
});

test('invalid email', () => {
  assert.equal(validateEmail('not-an-email'), 'Enter a valid email address.');
});

test('email containing leading and trailing spaces', () => {
  assert.equal(validateEmail('  user@example.com  '), '');
});

test('empty form values', () => {
  assert.equal(validateName(''), 'Name is required.');
  assert.equal(validateEmail(''), 'Email is required.');
});

test('correcting an invalid field', () => {
  assert.equal(validateName('A'), 'Name must be at least 2 characters.');
  assert.equal(validateName('Alex'), '');
});

test('valid form submission values', () => {
  assert.equal(validateName('Alex Johnson'), '');
  assert.equal(validateEmail('alex@example.com'), '');
});
