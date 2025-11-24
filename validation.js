// validation.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const email = document.getElementById('email');
  const fullName = document.getElementById('fullName');
  const terms = document.getElementById('terms');
  const successAlert = document.getElementById('successAlert');

  // Helper: set custom validity and show bootstrap invalid classes
  function validatePasswordMatch() {
    if (password.value === '' && confirmPassword.value === '') {
      confirmPassword.setCustomValidity(''); // let required/minlength handle emptiness
    } else if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match');
    } else {
      confirmPassword.setCustomValidity('');
    }
  }

  // Real-time checks
  password.addEventListener('input', () => {
    // reset custom validity for password length
    if (password.value.length > 0 && password.value.length < 8) {
      password.setCustomValidity('Password must be at least 8 characters.');
    } else {
      password.setCustomValidity('');
    }
    validatePasswordMatch();
    // Remove was-validated to keep UX clean while typing
    form.classList.remove('was-validated');
  });

  confirmPassword.addEventListener('input', () => {
    validatePasswordMatch();
    form.classList.remove('was-validated');
  });

  email.addEventListener('input', () => {
    // Basic HTML5 email validation handles pattern; remove was-validated while typing
    form.classList.remove('was-validated');
  });

  fullName.addEventListener('input', () => {
    form.classList.remove('was-validated');
  });

  // On submit: check validity, block submission if invalid, else show success (demo)
  form.addEventListener('submit', function (event) {
    // Ensure confirm password is validated against password
    validatePasswordMatch();

    // Use HTML5 constraint validation API
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      // For demo: prevent actual submission and show success message
      event.preventDefault();
      successAlert.classList.remove('d-none');
      successAlert.textContent = 'Registration successful (client-side validation passed).';
      // Optionally, here you would send form data to the server via fetch/XHR
      // e.g. fetch('/register', { method: 'POST', body: new FormData(form) })
    }

    form.classList.add('was-validated');
  }, false);

  // Accessibility improvement: show validation on blur too
  Array.from(form.elements).forEach((el) => {
    el.addEventListener('blur', () => {
      if (form.classList.contains('was-validated')) {
        // retrigger to update UI
        el.classList.toggle('is-invalid', !el.checkValidity());
      }
    });
  });
});