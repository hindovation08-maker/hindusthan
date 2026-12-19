/* ==========================================================================
   Student Login Front-End Prototype Script
   - Validates that Register Number and Date of Birth (DD/MM/YYYY) are filled.
   - Does NOT store, log, or transmit any entered personal information.
   - Navigates to result.html upon valid submission.
   ========================================================================== */

(function () {
  'use strict';

  var loginForm = document.getElementById('studentLoginForm');
  var registerInput = document.getElementById('registerNumber');
  var dobInput = document.getElementById('dobInput');
  var dobNativePicker = document.getElementById('dobNativePicker');
  var dobPickerButton = document.getElementById('dobPickerButton');
  var formError = document.getElementById('formError');

  if (!loginForm || !registerInput || !dobInput || !dobNativePicker || !formError) {
    return;
  }

  // Prevent selecting a future date in the native date picker
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var dd = String(today.getDate()).padStart(2, '0');
  dobNativePicker.max = yyyy + '-' + mm + '-' + dd;

  /**
   * Formats YYYY-MM-DD (from <input type="date">) into DD/MM/YYYY.
   */
  function formatIsoToDdmmyyyy(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') {
      return '';
    }
    var parts = isoDate.split('-');
    if (parts.length !== 3) {
      return '';
    }
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  /**
   * Validates that a string is a real calendar date in DD/MM/YYYY format.
   */
  function isValidDdmmyyyy(value) {
    var match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) {
      return false;
    }

    var day = parseInt(match[1], 10);
    var month = parseInt(match[2], 10);
    var year = parseInt(match[3], 10);

    if (year < 1900 || year > today.getFullYear()) {
      return false;
    }
    if (month < 1 || month > 12) {
      return false;
    }

    var testDate = new Date(year, month - 1, day);
    return (
      testDate.getFullYear() === year &&
      testDate.getMonth() === month - 1 &&
      testDate.getDate() === day
    );
  }

  function showError(message, focusTarget) {
    formError.textContent = message;
    formError.classList.add('is-visible');
    if (focusTarget) {
      focusTarget.classList.add('is-invalid');
      focusTarget.focus();
    }
  }

  function clearError() {
    formError.textContent = '';
    formError.classList.remove('is-visible');
    registerInput.classList.remove('is-invalid');
    dobInput.classList.remove('is-invalid');
  }

  // Sync native date picker selection -> DD/MM/YYYY text input
  dobNativePicker.addEventListener('change', function () {
    var formatted = formatIsoToDdmmyyyy(dobNativePicker.value);
    if (formatted) {
      dobInput.value = formatted;
      clearError();
    }
  });

  // Open native date picker when clicking the chevron/picker button
  if (dobPickerButton) {
    dobPickerButton.addEventListener('click', function () {
      if (typeof dobNativePicker.showPicker === 'function') {
        try {
          dobNativePicker.showPicker();
        } catch (err) {
          dobNativePicker.focus();
        }
      } else {
        dobNativePicker.focus();
      }
    });
  }

  // Also open picker smoothly on desktop when clicking an empty DOB field
  dobInput.addEventListener('click', function () {
    if (!dobInput.value && typeof dobNativePicker.showPicker === 'function') {
      try {
        dobNativePicker.showPicker();
      } catch (err) {
        // Fallback: user can type DD/MM/YYYY directly
      }
    }
  });

  // Auto-format numeric typing into DD/MM/YYYY
  dobInput.addEventListener('input', function () {
    clearError();
    var digits = dobInput.value.replace(/\D/g, '').slice(0, 8);
    var formatted = '';

    if (digits.length > 4) {
      formatted = digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
    } else if (digits.length > 2) {
      formatted = digits.slice(0, 2) + '/' + digits.slice(2);
    } else {
      formatted = digits;
    }

    dobInput.value = formatted;
  });

  registerInput.addEventListener('input', clearError);

  // Validate both fields and navigate to the result image page
  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    clearError();

    var registerNumber = registerInput.value.trim();
    var dobValue = dobInput.value.trim();

    if (!registerNumber) {
      showError('Please enter your Register Number.', registerInput);
      return;
    }

    if (!dobValue) {
      showError('Please select or enter your Date of Birth (DD/MM/YYYY).', dobInput);
      return;
    }

    if (!isValidDdmmyyyy(dobValue)) {
      showError('Please enter a valid Date of Birth in DD/MM/YYYY format.', dobInput);
      return;
    }

    // Prototype navigation only: no personal data is saved or transmitted
    window.location.href = 'result.html';
  });
})();
